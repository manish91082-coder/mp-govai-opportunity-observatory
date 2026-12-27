-- REVIEW ONLY. NEVER RUN ON PRODUCTION OR MAIN BRANCH. Native isolated CI fixture first.
-- The schema-only disposable branch needs a new empty database mp_govai_smoke
-- and explicitly reviewed scope. No actual login credential or claim is created here.
BEGIN;
DO $guard$ BEGIN
 IF pg_catalog.current_database() <> 'mp_govai_smoke'
    OR pg_catalog.current_setting('govai.smoke_schema_only',true) IS DISTINCT FROM 'AUTHORIZED_ISOLATED_SYNTHETIC'
    OR EXISTS(SELECT 1 FROM pg_catalog.pg_namespace WHERE nspname IN ('govai','govai_smoke'))
 THEN RAISE EXCEPTION 'Isolated empty smoke database and reviewed migration guard required'; END IF;
END $guard$;
CREATE ROLE govai_smoke_owner NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
CREATE ROLE govai_smoke_exec NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
-- Isolated database only: standard PUBLIC temp/connect/create privileges must not extend executor.
REVOKE ALL ON DATABASE mp_govai_smoke FROM PUBLIC;
REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT CONNECT ON DATABASE mp_govai_smoke TO govai_smoke_exec;
CREATE SCHEMA govai_smoke AUTHORIZATION govai_smoke_owner;
SET LOCAL ROLE govai_smoke_owner;
REVOKE ALL ON SCHEMA govai_smoke FROM PUBLIC;
CREATE TABLE govai_smoke.one_shot (
 claim text PRIMARY KEY CHECK (claim='GOVAI_SYNTHETIC_TEST_V1'),
 deployment_id text NOT NULL CHECK (deployment_id ~ '^dpl_[A-Za-z0-9]+$' AND length(deployment_id)<=128),
 git_sha text NOT NULL CHECK (git_sha ~ '^[a-f0-9]{40}$'),
 actor_sha256 text NOT NULL CHECK (actor_sha256 ~ '^[a-f0-9]{64}$'),
 approved_at timestamptz NOT NULL,
 approved_until timestamptz NOT NULL CHECK (approved_until>approved_at AND approved_until<=approved_at+interval '10 minutes'),
 reservation_nonce text UNIQUE CHECK (reservation_nonce ~ '^[a-f0-9]{64}$'),
 state text NOT NULL DEFAULT 'ARMED' CHECK(state IN ('ARMED','CONSUMED','TERMINAL','VOID')),
 consumed_at timestamptz,
 completed_at timestamptz,
 result_code text CHECK(result_code IN ('SYNTHETIC_PROVIDER_SMOKE_ONLY','TEST_PROVIDER_QUOTA','TEST_PROVIDER_ACCESS_DENIED','TEST_PROVIDER_UNAVAILABLE','TEST_PROVIDER_RESPONSE_INVALID')),
 CHECK ((state='ARMED' AND reservation_nonce IS NULL AND consumed_at IS NULL AND completed_at IS NULL AND result_code IS NULL)
 OR (state='VOID' AND reservation_nonce IS NULL AND consumed_at IS NULL AND completed_at IS NULL AND result_code IS NULL)
 OR (state='CONSUMED' AND reservation_nonce IS NOT NULL AND consumed_at IS NOT NULL AND completed_at IS NULL AND result_code IS NULL)
 OR (state='TERMINAL' AND reservation_nonce IS NOT NULL AND consumed_at IS NOT NULL AND completed_at IS NOT NULL AND result_code IS NOT NULL))
);
REVOKE ALL ON govai_smoke.one_shot FROM PUBLIC;
-- Runtime cannot re-arm, delete, insert or modify approval fields; even the owner
-- cannot accidentally reuse this claim via ordinary UPDATE/DELETE. Admin can of
-- course change DDL and must not reset/clone this branch until the key is revoked.
CREATE FUNCTION govai_smoke.guard_transition() RETURNS trigger LANGUAGE plpgsql
SET search_path=pg_catalog AS $f$
BEGIN
 IF TG_OP IN ('DELETE','TRUNCATE') THEN RAISE EXCEPTION 'Admission history cannot be deleted'; END IF;
 IF ROW(OLD.claim,OLD.deployment_id,OLD.git_sha,OLD.actor_sha256,OLD.approved_at,OLD.approved_until)
    IS DISTINCT FROM ROW(NEW.claim,NEW.deployment_id,NEW.git_sha,NEW.actor_sha256,NEW.approved_at,NEW.approved_until)
 THEN RAISE EXCEPTION 'Admission binding is immutable'; END IF;
 IF NOT ((OLD.state='ARMED' AND NEW.state IN ('CONSUMED','VOID')) OR
         (OLD.state='CONSUMED' AND NEW.state='TERMINAL' AND OLD.consumed_at IS NOT DISTINCT FROM NEW.consumed_at AND OLD.reservation_nonce IS NOT DISTINCT FROM NEW.reservation_nonce))
 THEN RAISE EXCEPTION 'Admission state cannot be reused'; END IF;
 RETURN NEW;
END $f$;
REVOKE ALL ON FUNCTION govai_smoke.guard_transition() FROM PUBLIC;
CREATE TRIGGER irreversible_claim BEFORE UPDATE OR DELETE ON govai_smoke.one_shot
FOR EACH ROW EXECUTE FUNCTION govai_smoke.guard_transition();
CREATE TRIGGER irreversible_truncate BEFORE TRUNCATE ON govai_smoke.one_shot
FOR EACH STATEMENT EXECUTE FUNCTION govai_smoke.guard_transition();
CREATE FUNCTION govai_smoke.reserve_once(p_claim text,p_deployment text,p_sha text,p_actor_hash text,p_nonce text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog SET lock_timeout='3s' AS $f$
DECLARE n integer;
BEGIN
 UPDATE govai_smoke.one_shot SET state='CONSUMED',consumed_at=pg_catalog.clock_timestamp(),reservation_nonce=p_nonce
 WHERE claim='GOVAI_SYNTHETIC_TEST_V1' AND p_claim=claim AND deployment_id=p_deployment AND git_sha=p_sha AND actor_sha256=p_actor_hash
 AND p_nonce ~ '^[a-f0-9]{64}$' AND state='ARMED' AND approved_at<=pg_catalog.clock_timestamp() AND approved_until>pg_catalog.clock_timestamp();
 GET DIAGNOSTICS n=ROW_COUNT; RETURN n=1;
END $f$;
CREATE FUNCTION govai_smoke.record_outcome(p_claim text,p_deployment text,p_sha text,p_actor_hash text,p_nonce text,p_result text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog SET lock_timeout='3s' AS $f$
DECLARE n integer;
BEGIN
 IF p_result IS NULL OR p_result NOT IN ('SYNTHETIC_PROVIDER_SMOKE_ONLY','TEST_PROVIDER_QUOTA','TEST_PROVIDER_ACCESS_DENIED','TEST_PROVIDER_UNAVAILABLE','TEST_PROVIDER_RESPONSE_INVALID') THEN RETURN false; END IF;
 UPDATE govai_smoke.one_shot SET state='TERMINAL',completed_at=pg_catalog.clock_timestamp(),result_code=p_result
 WHERE claim='GOVAI_SYNTHETIC_TEST_V1' AND p_claim=claim AND deployment_id=p_deployment AND git_sha=p_sha AND actor_sha256=p_actor_hash AND reservation_nonce=p_nonce AND state='CONSUMED';
 GET DIAGNOSTICS n=ROW_COUNT; RETURN n=1;
END $f$;
REVOKE ALL ON FUNCTION govai_smoke.reserve_once(text,text,text,text,text) FROM PUBLIC;
REVOKE ALL ON FUNCTION govai_smoke.record_outcome(text,text,text,text,text,text) FROM PUBLIC;
GRANT USAGE ON SCHEMA govai_smoke TO govai_smoke_exec;
GRANT EXECUTE ON FUNCTION govai_smoke.reserve_once(text,text,text,text,text) TO govai_smoke_exec;
GRANT EXECUTE ON FUNCTION govai_smoke.record_outcome(text,text,text,text,text,text) TO govai_smoke_exec;
RESET ROLE;
COMMIT;
