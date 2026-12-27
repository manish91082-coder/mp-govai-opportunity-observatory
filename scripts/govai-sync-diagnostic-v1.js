"use strict";
// Fixed output vocabulary only; never stringify driver errors, messages, hints, SQL, or values.
const CATEGORIES=new Set(["ARM","SOURCE","REVIEW","PLAN","ENDPOINT","SCOPE","DSN_HOST","DSN_FORMAT","DSN_SCHEME","DSN_ROLE","DSN_DATABASE","DSN_PASSWORD","DSN_QUERY","DSN_PORT","DRIVER","CONNECT_AUTH","CONNECT_TLS","CONNECT_UNREACHABLE","CONNECT_UNKNOWN","READ_ROLE","READ_ADMISSION","READ_SCOPE","READ_UNKNOWN","EFFECT_OR_CLOSE_UNKNOWN"]);
const DSN_CODES=new Set(["DSN_HOST","DSN_FORMAT","DSN_SCHEME","DSN_ROLE","DSN_DATABASE","DSN_PASSWORD","DSN_QUERY","DSN_PORT","ENDPOINT"]);
function codeOnly(e){try{return typeof e?.code==="string"?e.code:"";}catch{return "";}}
function diagnostic(stage,e){
 const code=codeOnly(e);
 if(stage==="DSN"&&DSN_CODES.has(code))return code;
 if(stage==="CONNECT"){
  if(["28P01","28000"].includes(code))return "CONNECT_AUTH";
  if(["ERR_TLS_CERT_ALTNAME_INVALID","DEPTH_ZERO_SELF_SIGNED_CERT","UNABLE_TO_VERIFY_LEAF_SIGNATURE","CERT_HAS_EXPIRED","SELF_SIGNED_CERT_IN_CHAIN","UNABLE_TO_GET_ISSUER_CERT_LOCALLY","ERR_SSL_WRONG_VERSION_NUMBER"].includes(code))return "CONNECT_TLS";
  if(["ENOTFOUND","EAI_AGAIN","ECONNREFUSED","ETIMEDOUT","EHOSTUNREACH","ENETUNREACH","ECONNRESET","CONNECT_TIMEOUT","CONNECTION_CLOSED"].includes(code))return "CONNECT_UNREACHABLE";
  return "CONNECT_UNKNOWN";
 }
 return CATEGORIES.has(stage)?stage:"READ_UNKNOWN";
}
function safeError(code){const e=new Error(code==="ENDPOINT"?"DB_ENDPOINT_SCOPE_REQUIRED":"DB_SCOPE_REQUIRED");e.code=code;return e;}
module.exports={diagnostic,safeError};
