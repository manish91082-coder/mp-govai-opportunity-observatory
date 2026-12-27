-- REVIEW ONLY; not executed. No role creation, grants, admission rows or live changes.
BEGIN;
CREATE TABLE govai.sync_admission_v2 (
 source_sha text PRIMARY KEY CHECK(source_sha ~ '^[0-9a-f]{40}$'),
 manifest_sha text NOT NULL CHECK(manifest_sha ~ '^[0-9a-f]{64}$'),
 review_sha text NOT NULL CHECK(review_sha ~ '^[0-9a-f]{64}$'),
 project_id text NOT NULL CHECK(project_id='bold-cake-45013752'),
 branch_id text NOT NULL CHECK(branch_id='br-frosty-pine-brnh1o9a'),
 mode text NOT NULL CHECK(mode='ADDITIVE_ONLY_HELD_EXISTING'),
 run_id text NOT NULL UNIQUE CHECK(run_id ~ '^[1-9][0-9]{0,19}$'),
 endpoint_id_sha text NOT NULL CHECK(endpoint_id_sha ~ '^[0-9a-f]{64}$'),
 endpoint_host_sha text NOT NULL CHECK(endpoint_host_sha ~ '^[0-9a-f]{64}$'),
 expires_at timestamptz NOT NULL,
 baseline jsonb NOT NULL CHECK(jsonb_typeof(baseline)='object'),
 allowed_keys jsonb NOT NULL CHECK(jsonb_typeof(allowed_keys)='object'),
 held jsonb NOT NULL CHECK(jsonb_typeof(held)='object'),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(source_sha,manifest_sha,review_sha,run_id)
);
CREATE TABLE govai.sync_attempt_v2 (
 source_sha text PRIMARY KEY,
 manifest_sha text NOT NULL,
 review_sha text NOT NULL,
 run_id text NOT NULL,
 nonce_sha text NOT NULL CHECK(nonce_sha ~ '^[0-9a-f]{64}$'),
 reserved_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(source_sha,manifest_sha,review_sha,run_id),
 FOREIGN KEY(source_sha,manifest_sha,review_sha,run_id)
 REFERENCES govai.sync_admission_v2(source_sha,manifest_sha,review_sha,run_id)
);
CREATE TABLE govai.sync_receipt_v2 (
 source_sha text PRIMARY KEY,
 manifest_sha text NOT NULL,
 review_sha text NOT NULL,
 run_id text NOT NULL,
 status text NOT NULL CHECK(status='PARTIAL_ADDITIVE_RECONCILIATION'),
 counts jsonb NOT NULL CHECK(jsonb_typeof(counts)='object'),
 post_rowset jsonb NOT NULL CHECK(jsonb_typeof(post_rowset)='object'),
 completed_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY(source_sha,manifest_sha,review_sha,run_id)
 REFERENCES govai.sync_attempt_v2(source_sha,manifest_sha,review_sha,run_id)
);
REVOKE ALL ON govai.sync_admission_v2,govai.sync_attempt_v2,govai.sync_receipt_v2 FROM PUBLIC;
COMMIT;
-- Role remains nonexistent. Future separate specific authorization: SELECT all nine public
-- sync tables + scoped admission/attempt/receipt, INSERT nine public sync tables +
-- attempt/receipt, minimum sequence usage if needed. No UPDATE/DELETE/DDL/ownership/membership.
-- Existing schema, current broad govai_app, live Vercel, provider and records untouched.
