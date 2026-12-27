"use strict";
// Exact scoped commissioning guard; environment markers are NOT protected-setting proof.
const REPO="manish91082-coder/mp-govai-opportunity-observatory";
const WORKFLOW=REPO+"/.github/workflows/govai-sync-commissioning-once.yml@refs/heads/main";
const REVIEW_SHA="8355332e9f67bdb33df2e575f5dd5c2601a8770095b58b539ee9f712a5057a35";
const MANIFEST_SHA="f2aa586ca8996f9633921a53f7cf9d4f19d5cf3813bf77c42c88284856c2232b";
const SHA=/^[a-f0-9]{40}$/,HASH=/^[a-f0-9]{64}$/,RUN=/^[1-9][0-9]{0,19}$/;
function exactSyncArm(e){
 if(e.GITHUB_ACTOR!=="github-actions[bot]"||e.GITHUB_TRIGGERING_ACTOR!=="github-actions[bot]"||e.GITHUB_ACTOR_ID!=="41898282"||e.GITHUB_ACTIONS!=="true"||e.RUNNER_ENVIRONMENT!=="github-hosted"||e.GITHUB_REPOSITORY!==REPO||e.GITHUB_EVENT_NAME!=="workflow_dispatch"||e.GITHUB_REF!=="refs/heads/main"||e.GITHUB_WORKFLOW_REF!==WORKFLOW||e.GITHUB_RUN_ATTEMPT!=="1"||e.GOVAI_SYNC_ARMED!=="1"||e.GOVAI_SYNC_PROTECTED_ENVIRONMENT!=="govai-sync-review")return false;
 const sha=e.GITHUB_SHA,id=e.GITHUB_RUN_ID,validation=e.GOVAI_VALIDATION_RUN_ID;
 if(!SHA.test(sha??"")||e.GITHUB_WORKFLOW_SHA!==sha||e.GOVAI_SYNC_APPROVED_SHA!==sha||e.GOVAI_VALIDATED_SHA!==sha||!RUN.test(id??"")||e.GOVAI_SYNC_APPROVED_RUN_ID!==id||!RUN.test(validation??"")||id===validation||e.GOVAI_SYNC_APPROVED_VALIDATION_RUN_ID!==validation)return false;
 return e.GOVAI_SYNC_REVIEW_SHA===REVIEW_SHA&&e.GOVAI_SYNC_MANIFEST_SHA===MANIFEST_SHA&&HASH.test(e.GOVAI_SYNC_PROTECTION_REVIEW_SHA??"")&&!/^0+$/.test(e.GOVAI_SYNC_PROTECTION_REVIEW_SHA);
}
function exactReviewHash(reviewSha,manifestSha){return reviewSha===REVIEW_SHA&&manifestSha===MANIFEST_SHA;}
if(require.main===module){if(exactSyncArm(process.env))console.log("GOVAI_SYNC_ARM_SCOPE_MATCH_ONLY");else{console.error("GOVAI_SYNC_ARM_DISABLED");process.exitCode=1;}}
module.exports={exactSyncArm,exactReviewHash,REVIEW_SHA,MANIFEST_SHA,REPO,WORKFLOW};
