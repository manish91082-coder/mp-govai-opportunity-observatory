#!/usr/bin/env bash
# Real disposable *local-only* SQL acceptance fixture. Never accepts a DSN, remote
# host, password, cloud token, existing data directory or live database.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
if [[ "$(id -u)" -eq 0 ]]; then echo "Run as non-root in isolated PostgreSQL CI." >&2; exit 2; fi
for bin in initdb pg_ctl psql; do command -v "$bin" >/dev/null || { echo "Required native PostgreSQL tool missing: $bin" >&2; exit 2; }; done
export LC_ALL=C
# Do not let ambient configured PG credentials or service definitions enter the fixture.
unset PGHOST PGHOSTADDR PGPORT PGUSER PGPASSWORD PGDATABASE PGSERVICE PGSERVICEFILE PGOPTIONS PGSSLMODE PGSSLROOTCERT PGSSLCERT PGSSLKEY PGCONNECT_TIMEOUT PGAPPNAME
t="$(mktemp -d /tmp/govai-smoke-native.XXXXXX)"
trap 'pg_ctl -D "$t/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf -- "$t"' EXIT
chmod 700 "$t"; mkdir "$t/socket"
initdb -D "$t/data" -A trust -U postgres --no-locale >"$t/init.log"
pg_ctl -D "$t/data" -l "$t/start.log" -o "-k $t/socket -c listen_addresses='' -c unix_socket_permissions=0700" -w start >/dev/null
psql0=(psql -X -v ON_ERROR_STOP=1 -h "$t/socket" -p 5432 -U postgres)
m="$root/migrations/review_only/003_govai_smoke_admission.sql"
[[ "$("${psql0[@]}" -d postgres -At -c "SHOW server_version_num")" == 170012 ]]
if "${psql0[@]}" -d postgres -f "$m" >"$t/guard.log" 2>&1; then echo "Wrong-database guard failed" >&2; exit 1; fi
"${psql0[@]}" -d postgres -c 'CREATE DATABASE mp_govai_smoke' >/dev/null
admin=("${psql0[@]}" -d mp_govai_smoke)
"${admin[@]}" -c "SET govai.smoke_schema_only='AUTHORIZED_ISOLATED_SYNTHETIC'" -f "$m" >/dev/null
"${admin[@]}" <<'SQL' >/dev/null
CREATE ROLE govai_smoke_login LOGIN INHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT govai_smoke_exec TO govai_smoke_login;
BEGIN;
SET ROLE govai_smoke_owner;
INSERT INTO govai_smoke.one_shot(claim,deployment_id,git_sha,actor_sha256,approved_at,approved_until)
VALUES('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),clock_timestamp()-interval '5 minutes',clock_timestamp()-interval '1 minute');
RESET ROLE;
SET LOCAL ROLE govai_smoke_exec;
DO $$ BEGIN
 IF govai_smoke.reserve_once('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),repeat('c',64)) THEN RAISE EXCEPTION 'Expired fixture admitted'; END IF;
END $$;
ROLLBACK;
SET ROLE govai_smoke_owner;
INSERT INTO govai_smoke.one_shot(claim,deployment_id,git_sha,actor_sha256,approved_at,approved_until)
VALUES('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),clock_timestamp(),clock_timestamp()+interval '5 minutes');
RESET ROLE;
SQL
worker=(psql -X -v ON_ERROR_STOP=1 -h "$t/socket" -p 5432 -U govai_smoke_login -d mp_govai_smoke -At)
claim="govai_smoke.reserve_once('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),repeat('c',64))"
claim2="govai_smoke.reserve_once('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),repeat('d',64))"
wrong="govai_smoke.reserve_once('GOVAI_SYNTHETIC_TEST_V1','dpl_DIFFERENT',repeat('a',40),repeat('b',64),repeat('c',64))"
[[ "$("${worker[@]}" -c "SELECT $wrong")" == f ]]
# Confirm rollback alone is not a durable reservation; no provider is involved.
"${worker[@]}" -c "BEGIN; SELECT $claim; ROLLBACK;" >/dev/null
# Direct access to admission table, create (including temporary tables), role
# escalation and mutation are denied. No actual public or private service exists.
for sql in 'SELECT * FROM govai_smoke.one_shot' 'DELETE FROM govai_smoke.one_shot' 'TRUNCATE govai_smoke.one_shot' "UPDATE govai_smoke.one_shot SET state='ARMED'" 'CREATE TEMP TABLE should_not_exist(id int)' 'CREATE TABLE public.should_not_exist(id int)' 'SET ROLE govai_smoke_owner'; do
 if "${worker[@]}" -c "$sql" >"$t/rejected.log" 2>&1; then echo "Executor privilege denial failed" >&2; exit 1; fi
done
# Independent real native sessions share a committed, not in-memory, admission.
"${worker[@]}" -c "SELECT $claim" >"$t/one" & p1=$!
"${worker[@]}" -c "SELECT $claim2" >"$t/two" & p2=$!
wait "$p1"; wait "$p2"
got="$(cat "$t/one" "$t/two" | sort | paste -sd ',' -)"
[[ "$got" == f,t ]]
[[ "$("${worker[@]}" -c "SELECT $claim")" == f ]]
winner="$("${admin[@]}" -At -c 'SELECT reservation_nonce FROM govai_smoke.one_shot')"
[[ "$winner" =~ ^[cd]{64}$ ]]
wrong_nonce="govai_smoke.record_outcome('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),repeat('0',64),'TEST_PROVIDER_UNAVAILABLE')"
[[ "$("${worker[@]}" -c "SELECT $wrong_nonce")" == f ]]
outcome="govai_smoke.record_outcome('GOVAI_SYNTHETIC_TEST_V1','dpl_SYNTHETIC',repeat('a',40),repeat('b',64),'$winner',"
[[ "$("${worker[@]}" -c "SELECT ${outcome}'INVALID_CODE')")" == f ]]
[[ "$("${worker[@]}" -c "SELECT ${outcome}'TEST_PROVIDER_UNAVAILABLE')")" == t ]]
[[ "$("${worker[@]}" -c "SELECT ${outcome}'SYNTHETIC_PROVIDER_SMOKE_ONLY')")" == f ]]
[[ "$("${worker[@]}" -c "SELECT $claim")" == f ]]
[[ "$("${admin[@]}" -At -c "SELECT state||':'||result_code FROM govai_smoke.one_shot")" == TERMINAL:TEST_PROVIDER_UNAVAILABLE ]]
for sql in "UPDATE govai_smoke.one_shot SET state='ARMED'" "UPDATE govai_smoke.one_shot SET deployment_id='dpl_OTHER'" 'DELETE FROM govai_smoke.one_shot' 'TRUNCATE govai_smoke.one_shot'; do
 if "${admin[@]}" -c "$sql" >"$t/owner-denial.log" 2>&1; then echo "Immutable admission guard failed" >&2; exit 1; fi
done
echo 'NATIVE_SYNTHETIC_ONE_SHOT_PASS: 2 sessions, exactly 1 true; nonce-bound finalization; closed claim immutable; scoped role denied direct access.'
