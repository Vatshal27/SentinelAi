# SentinelAI Security Report

- Schema: 3
- Created: 2026-10-31T09:22:27.813Z
- Updated: 2026-10-31T09:23:01.818Z
- Retention preference: 30 days (informational; no automatic report deletion)

> Findings are best-effort indicators, not a security certification. A section marked skipped was not assessed.

## Baseline comparison

Compared with prior completed static/runtime snapshot: 2026-10-31T09:23:01.818Z

| Current | Added | Resolved | Unchanged |
| --- | --- | --- | --- |
| 2 | 0 | 0 | 2 |

## Static analysis

Status: **COMPLETED** · 2026-10-31T09:22:27.813Z

Provenance: workspace-source-analysis

### Coverage

| Measure | Count | Interpretation |
| --- | --- | --- |
| source | — | Configured static scanners returned a result. |

### Findings

| Severity | Finding | Location | Evidence / explanation |
| --- | --- | --- | --- |
| MEDIUM | Cross-Site Scripting | app.js:5 | User input is directly inserted into HTML response. |


## LLM analysis

Status: **SKIPPED** · 2026-10-31T09:22:27.822Z

Not completed: LLM analysis was not enabled or no LLM result was returned.

### Findings

No findings: this workflow was skipped, so no checks ran.

## Safe Simulation

Status: **COMPLETED** · 2026-10-31T09:22:46.363Z

Provenance: simulation

### Simulation summary

| Signal | Value | Meaning |
| --- | --- | --- |
| Findings recorded | 0 | Synthetic fixture observations are separate; they are not project findings. |
| Synthetic signals reproduced | 42 | Controlled fixture detections; not project findings. |
| Observed exposure locations | 9 | Categories and masked indicators shown below; raw response bodies are not included. |
| Planned / executed / skipped | 44 / 44 / 0 | Execution is distinct from verdict. Skipped and inapplicable probes are not negative results. |
| Inconclusive / not reproduced | 0 / 0 | A non-reproduced check does not establish absence. |
| Not applicable / failed / unknown | 0 / 0 / 0 | These states reduce effective coverage and are not successes. |

#### Results by probe type

| Probe / fixture | Planned | Executed | Skipped | Not applicable | Failed | Unknown | Confirmed | Exposure | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SQL Injection | 3 | 3 | 0 | 0 | 0 | 0 | — | 0 | The controlled sqli Safe Simulation fixture reproduced its expected security signal. |
| NoSQL Injection | 2 | 2 | 0 | 0 | 0 | 0 | — | 0 | The controlled nosqli Safe Simulation fixture reproduced its expected security signal. |
| Command Injection | 3 | 3 | 0 | 0 | 0 | 0 | — | 0 | The controlled cmdi Safe Simulation fixture reproduced its expected security signal. |
| Code Injection | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled code_injection Safe Simulation fixture reproduced its expected security signal. |
| Server-Side Template Injection | 2 | 2 | 0 | 0 | 0 | 0 | — | 0 | The controlled ssti Safe Simulation fixture reproduced its expected security signal. |
| LDAP Injection | 2 | 2 | 0 | 0 | 0 | 0 | — | 0 | The controlled ldap_injection Safe Simulation fixture reproduced its expected security signal. |
| XPath Injection | 2 | 2 | 0 | 0 | 0 | 0 | — | 0 | The controlled xpath_injection Safe Simulation fixture reproduced its expected security signal. |
| XML External Entity | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled xxe Safe Simulation fixture reproduced its expected security signal. |
| Prototype Pollution | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled prototype_pollution Safe Simulation fixture reproduced its expected security signal. |
| Insecure Deserialization | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled insecure_deserialization Safe Simulation fixture reproduced its expected security signal. |
| Path Traversal | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled path_traversal Safe Simulation fixture reproduced its expected security signal. |
| Local File Inclusion | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled lfi Safe Simulation fixture reproduced its expected security signal. |
| Unsafe File Upload | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled file_upload Safe Simulation fixture reproduced its expected security signal. |
| Authentication Bypass | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled auth_bypass Safe Simulation fixture reproduced its expected security signal. |
| IDOR / BOLA | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled idor Safe Simulation fixture reproduced its expected security signal. |
| JWT Security | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled jwt Safe Simulation fixture reproduced its expected security signal. |
| Cross-Site Request Forgery | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled csrf Safe Simulation fixture reproduced its expected security signal. |
| Mass Assignment | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled mass_assignment Safe Simulation fixture reproduced its expected security signal. |
| Race Condition | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled race_condition Safe Simulation fixture reproduced its expected security signal. |
| Business Logic Flaw | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled business_logic Safe Simulation fixture reproduced its expected security signal. |
| Cross-Site Scripting | 2 | 2 | 0 | 0 | 0 | 0 | — | 0 | The controlled XSS fixture reflected the expected synthetic payload. |
| Open Redirect | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The application redirected to the controlled external test origin. |
| Server-Side Request Forgery | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled ssrf Safe Simulation fixture reproduced its expected security signal. |
| Host Header Injection | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled host_header_injection Safe Simulation fixture reproduced its expected security signal. |
| WebSocket Security | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled websocket_security Safe Simulation fixture reproduced its expected security signal. |
| GraphQL Security | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled graphql_security Safe Simulation fixture reproduced its expected security signal. |
| CORS Misconfiguration | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled cors Safe Simulation fixture reproduced its expected security signal. |
| Security Headers | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled security_headers Safe Simulation fixture reproduced its expected security signal. |
| Cookie Security | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled cookie_security Safe Simulation fixture reproduced its expected security signal. |
| Unsafe HTTP Methods | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled unsafe_http_methods Safe Simulation fixture reproduced its expected security signal. |
| HTTP Request Smuggling | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled request_smuggling Safe Simulation fixture reproduced its expected security signal. |
| Web Cache Poisoning | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled cache_poisoning Safe Simulation fixture reproduced its expected security signal. |
| Sensitive Data Exposure | 1 | 1 | 0 | 0 | 0 | 0 | — | 0 | The controlled sensitive_data Safe Simulation fixture reproduced its expected security signal. |
| Debug Information Exposure | 1 | 1 | 0 | 0 | 0 | 0 | — | 1 | The runtime response exposed debugging or stack-trace information. |
| Directory Listing | 1 | 1 | 0 | 0 | 0 | 0 | — | 1 | The runtime response appears to expose a directory index. |

#### Observed data exposure (masked)

| Category | Data type | Location | Masked sample | Occurrences |
| --- | --- | --- | --- | --- |
| personal_data | Email Address | $.results[0].email | admi***********ocal | 10 |
| personal_data | Email Address | $.results[1].email | stud************ocal | 10 |
| personal_data | Email Address | $.users[0].email | admi***********ocal | 2 |
| personal_data | Email Address | $.users[1].email | stud************ocal | 2 |
| credential | Application Secret | response-body@63 | synt********ret" | 2 |
| credential | Application Secret | response-body@115 | synt*******ken" | 2 |
| personal_data | Phone Number | response-body@153 | 12******90 | 2 |
| credential | Application Secret | $.syntheticSecret | SENT************_USE | 2 |
| credential | Authentication Token | $.syntheticToken | sent************7890 | 2 |

**Interpretation:** fixtures deliberately contain synthetic vulnerable behavior and test SentinelAI’s detection pipeline. They do not test or establish vulnerabilities in this workspace.

### Findings

No findings among the checks actually run. Untested areas remain unknown.


## Project Validation

Status: **COMPLETED** · 2026-10-31T09:23:01.818Z

Provenance: project-validation

### Coverage

| Measure | Count | Interpretation |
| --- | --- | --- |
| planned probes | 36 | Probe plans in this report; this is not the number executed. |
| executed probes | 7 | Requests with a recorded HTTP response. |
| skipped probes | 29 | No request was executed for these probes. |
| not applicable | 30 | Probe could not apply to discovered routes or supplied context. |
| failed probes | 0 | Probe execution failed. |
| unknown execution | 0 | Execution state could not be established. |

#### Probe coverage by type

| Probe type | Planned | Executed | Skipped | N/A | Failed | Unknown |
| --- | --- | --- | --- | --- | --- | --- |
| cors | 1 | 1 | 0 | 0 | 0 | 0 |
| security_headers | 1 | 1 | 0 | 0 | 0 | 0 |
| cookie_security | 1 | 1 | 0 | 1 | 0 | 0 |
| unsafe_http_methods | 1 | 1 | 0 | 0 | 0 | 0 |
| sensitive_data | 1 | 1 | 0 | 0 | 0 | 0 |
| debug_exposure | 1 | 1 | 0 | 0 | 0 | 0 |
| directory_listing | 1 | 1 | 0 | 0 | 0 | 0 |
| sqli | 1 | 0 | 1 | 1 | 0 | 0 |
| nosqli | 1 | 0 | 1 | 1 | 0 | 0 |
| cmdi | 1 | 0 | 1 | 1 | 0 | 0 |
| code_injection | 1 | 0 | 1 | 1 | 0 | 0 |
| ssti | 1 | 0 | 1 | 1 | 0 | 0 |
| ldap_injection | 1 | 0 | 1 | 1 | 0 | 0 |
| xpath_injection | 1 | 0 | 1 | 1 | 0 | 0 |
| xxe | 1 | 0 | 1 | 1 | 0 | 0 |
| prototype_pollution | 1 | 0 | 1 | 1 | 0 | 0 |
| insecure_deserialization | 1 | 0 | 1 | 1 | 0 | 0 |
| path_traversal | 1 | 0 | 1 | 1 | 0 | 0 |
| lfi | 1 | 0 | 1 | 1 | 0 | 0 |
| file_upload | 1 | 0 | 1 | 1 | 0 | 0 |
| auth_bypass | 1 | 0 | 1 | 1 | 0 | 0 |
| idor | 1 | 0 | 1 | 1 | 0 | 0 |
| jwt | 1 | 0 | 1 | 1 | 0 | 0 |
| csrf | 1 | 0 | 1 | 1 | 0 | 0 |
| mass_assignment | 1 | 0 | 1 | 1 | 0 | 0 |
| race_condition | 1 | 0 | 1 | 1 | 0 | 0 |
| business_logic | 1 | 0 | 1 | 1 | 0 | 0 |
| xss | 2 | 0 | 2 | 2 | 0 | 0 |
| open_redirect | 1 | 0 | 1 | 1 | 0 | 0 |
| ssrf | 1 | 0 | 1 | 1 | 0 | 0 |
| host_header_injection | 1 | 0 | 1 | 1 | 0 | 0 |
| websocket_security | 1 | 0 | 1 | 1 | 0 | 0 |
| graphql_security | 1 | 0 | 1 | 1 | 0 | 0 |
| request_smuggling | 1 | 0 | 1 | 1 | 0 | 0 |
| cache_poisoning | 1 | 0 | 1 | 1 | 0 | 0 |

### Validation summary

| Signal | Value | Meaning |
| --- | --- | --- |
| Findings recorded | 1 | Findings passed to this validation run. |
| Runtime vulnerabilities confirmed | 0 | Confirmed only when runtime evidence met the verdict criteria. |
| Observed exposure locations | 1 | No exposure records were included in this result. |
| Planned / executed / skipped | 36 / 7 / 29 | Execution is distinct from verdict. Skipped and inapplicable probes are not negative results. |
| Inconclusive / not reproduced | 1 / 4 | A non-reproduced check does not establish absence. |
| Not applicable / failed / unknown | 30 / 0 / 0 | These states reduce effective coverage and are not successes. |

#### Results by probe type

| Probe / fixture | Planned | Executed | Skipped | Not applicable | Failed | Unknown | Confirmed | Exposure | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CORS Misconfiguration | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | The supported CORS misconfiguration signal was not reproduced. |
| Security Headers | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | The tested response is missing recommended security header(s): content-security-policy, x-content-type-options, referrer-policy. |
| Cookie Security | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | The tested response did not set a cookie. |
| Unsafe HTTP Methods | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | The server did not provide an Allow header for HTTP method analysis. |
| Sensitive Data Exposure | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | No supported sensitive-data exposure signal was observed. |
| Debug Information Exposure | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | No supported debug-information exposure was observed. |
| Directory Listing | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | No directory-index exposure was observed. |
| SQL Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| NoSQL Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| Command Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| Code Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| Server-Side Template Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| LDAP Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| XPath Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| XML External Entity | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | XML External Entity requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Prototype Pollution | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Prototype Pollution requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Insecure Deserialization | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Insecure Deserialization requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Path Traversal | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Requires a target-owned canary path explicitly supplied for this project; generic filesystem traversal probes are disabled. |
| Local File Inclusion | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Requires a target-owned canary path explicitly supplied for this project; generic filesystem traversal probes are disabled. |
| Unsafe File Upload | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Unsafe File Upload requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Authentication Bypass | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Authentication Bypass requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| IDOR / BOLA | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | IDOR / BOLA requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| JWT Security | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | JWT Security requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Cross-Site Request Forgery | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Cross-Site Request Forgery requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Mass Assignment | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Mass Assignment requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Race Condition | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Race Condition requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Business Logic Flaw | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Business Logic Flaw requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Cross-Site Scripting | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| Open Redirect | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | No discovered route matched the applicability requirements for this runtime check. |
| Server-Side Request Forgery | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Server-Side Request Forgery requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Host Header Injection | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Host Header Injection requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| WebSocket Security | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | WebSocket Security requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| GraphQL Security | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | GraphQL Security requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| HTTP Request Smuggling | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | HTTP Request Smuggling requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| Web Cache Poisoning | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | Web Cache Poisoning requires additional trusted application context before SentinelAI can test it safely against a project runtime. |
| cors | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| security_headers | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| cookie_security | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| unsafe_http_methods | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| sensitive_data | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| debug_exposure | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| directory_listing | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| sqli | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| nosqli | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| cmdi | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| code_injection | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| ssti | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| ldap_injection | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| xpath_injection | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| xxe | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| prototype_pollution | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| insecure_deserialization | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| path_traversal | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| lfi | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| file_upload | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| auth_bypass | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| idor | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| jwt | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| csrf | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| mass_assignment | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| race_condition | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| business_logic | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| xss | 2 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| open_redirect | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| ssrf | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| host_header_injection | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| websocket_security | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| graphql_security | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| request_smuggling | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |
| cache_poisoning | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | Counts are per recorded probe; unlisted application routes/behaviors were not assessed. |

**Interpretation:** validation is limited to the explicitly executed probes and discovered routes. “Not reproduced” is not proof of safety; skipped, inapplicable, failed, and unknown checks are not negative results.

### Findings

| Severity | Finding | Location | Evidence / explanation |
| --- | --- | --- | --- |
| MEDIUM | Cross-Site Scripting | app.js:5 | User input is directly inserted into HTML response. |
