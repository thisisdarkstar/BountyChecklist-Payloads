# BountyChecklist Payloads

Curated bug bounty payloads and wordlists for the BountyChecklist Chrome Extension.

- **34 categories · 33,589 unique payloads**
- Every category is available as **structured JSON** in `payloads/` and as a **plain-text wordlist** (one payload per line) at the repo root (e.g. `xss.txt`) and mirrored under `txt/`.
- Root `manifest.json` lists every file with counts, descriptions, sizes, and raw URL paths.
- Interactive index: `https://thisisdarkstar.github.io/BountyChecklist-Payloads/`

## Quick Grab

Replace `xss` with any category or file name from the table below.

```bash
# Plain-text wordlist (one payload per line)
curl -s https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/xss.txt
wget -qO- https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/ssrf.txt

# Save to a file
curl -s -o xss.txt https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/xss.txt
wget -qO xss.txt https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/xss.txt

# txt/ mirror of the same files also works
curl -s https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/txt/xss.txt

# Structured JSON
curl -s https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/payloads/sql-injection.json | jq '.payloads[]'

# List categories with counts
curl -s https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/manifest.json | jq -r '.files[] | "\(.count)\t\(.txt)\t\(.name)"'

# GitHub Pages mirror
curl -s https://thisisdarkstar.github.io/BountyChecklist-Payloads/txt/graphql.txt

# External curated sources (SecLists example)
curl -s https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/common.txt
curl -s https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/api/api-endpoints.txt
curl -s https://raw.githubusercontent.com/danielmiessler/SecLists/master/Fuzzing/LFI/LFI-Jhaddix.txt
```

Pipe directly into tools:

```bash
curl -s .../txt/sql-injection.txt | ffuf -w - -u https://target.com/?id=FUZZ
curl -s .../txt/sensitive-endpoints.txt | xargs -I{} curl -s -o /dev/null -w "%{http_code} {}\n" https://target.com{}
```

## Payload Files

JSON lives in `payloads/`. Plain-text wordlists live at the repository root (e.g. `xss.txt`) and are also mirrored under `txt/`.

| JSON | Plain text | Count | Description |
|------|------------|------:|-------------|
| `403-bypass.json` | `403-bypass.txt` | 163 | Path normalization, header spoofing, and method override payloads for bypassing 401/403 restrictions |
| `bug-bounty-dorks.json` | `bug-bounty-dorks.txt` | 93 | Google dorks for finding bug bounty programs, disclosure pages, and vulnerable targets |
| `cloud-metadata.json` | `cloud-metadata.txt` | 82 | Cloud instance metadata URLs for AWS, GCP, Azure, DigitalOcean, Alibaba, Oracle, Kubernetes, and ECS SSRF testing |
| `command-injection.json` | `command-injection.txt` | 146 | OS command injection payloads for Unix and Windows including separators, substitution, encoding, and timing tests |
| `cors.json` | `cors.txt` | 68 | Origin header values and preflight headers for testing CORS misconfigurations and trust bypasses |
| `crlf-injection.json` | `crlf-injection.txt` | 79 | Carriage return / line feed injection payloads for response splitting, header injection, and cookie manipulation |
| `csrf.json` | `csrf.txt` | 49 | CSRF proof-of-concept snippets and token/validation bypass techniques for bug bounty reports |
| `deserialization.json` | `deserialization.txt` | 81 | Serialization magic bytes, gadget markers, and payloads for Java, PHP, Python, Node.js, .NET, Ruby, and YAML deserialization testing |
| `file-upload.json` | `file-upload.txt` | 115 | File extension, filename, content-type, and polyglot payloads for testing insecure file uploads |
| `graphql.json` | `graphql.txt` | 66 | GraphQL introspection, schema discovery, batching, alias, and injection payloads |
| `host-header-injection.json` | `host-header-injection.txt` | 88 | Host header values and spoofed forwarding headers for host header attacks, password reset poisoning, and cache poisoning |
| `html-injection.json` | `html-injection.txt` | 90 | HTML injection payloads for markup injection, phishing, and defacement testing |
| `http-request-smuggling.json` | `http-request-smuggling.txt` | 66 | CL.TE, TE.CL, TE.TE, and obfuscated Transfer-Encoding/Content-Length test payloads and headers |
| `idor.json` | `idor.txt` | 104 | Object reference values, encoding tricks, and identifier patterns for testing IDOR and broken object-level authorization |
| `jwt.json` | `jwt.txt` | 96 | JWT header/claim payloads, alg-none tokens, key confusion, kid/jku injections, and weak secret candidates |
| `ldap-injection.json` | `ldap-injection.txt` | 80 | LDAP injection payloads for authentication bypass and filter manipulation |
| `lfi.json` | `lfi.txt` | 122 | LFI and RFI payloads including traversal, PHP wrappers, log poisoning, and sensitive file paths |
| `nosql-injection.json` | `nosql-injection.txt` | 105 | NoSQL injection payloads for MongoDB, CouchDB, and similar databases including operator injection and JS injection |
| `oauth.json` | `oauth.txt` | 112 | OAuth/OIDC redirect_uri bypass, scope escalation, token handling, and flow manipulation payloads |
| `open-redirect.json` | `open-redirect.txt` | 112 | Open redirect payloads using protocol-relative URIs, backslashes, encoding, userinfo, and scheme tricks |
| `parameters.json` | `parameters.txt` | 419 | High-value parameter names for hidden parameter discovery, fuzzing, and bug bounty recon |
| `path-traversal.json` | `path-traversal.txt` | 28179 | Directory traversal payloads for Unix and Windows in encoded and normalized variants |
| `prototype-pollution.json` | `prototype-pollution.txt` | 80 | Prototype pollution payloads in query-string, JSON, dotted-key, and encoded formats |
| `rce.json` | `rce.txt` | 129 | RCE, OS command execution, Shellshock, Log4Shell, and common exploit payloads for Linux and Windows |
| `sensitive-endpoints.json` | `sensitive-endpoints.txt` | 307 | High-signal paths, backup files, config files, debug endpoints, and admin/API routes for content discovery |
| `sql-injection.json` | `sql-injection.txt` | 808 | SQL Injection payloads for database testing - includes time-based, union-based, boolean-based, and error-based techniques |
| `ssrf.json` | `ssrf.txt` | 350 | Server-Side Request Forgery payloads for testing internal resource access |
| `ssti.json` | `ssti.txt` | 87 | SSTI detection polyglots and exploitation payloads for Jinja2, Twig, Freemarker, Velocity, Mako, ERB, Smarty, Thymeleaf, Groovy, and others |
| `subdomain-takeover.json` | `subdomain-takeover.txt` | 112 | Dangling CNAME service domains and fingerprints commonly vulnerable to subdomain takeover |
| `web-cache-poisoning.json` | `web-cache-poisoning.txt` | 118 | Unkeyed header candidates, cache deception paths, and poisoning helpers for testing web cache behavior |
| `wordpress.json` | `wordpress.txt` | 43 | WordPress endpoints, files, and enumeration paths |
| `xpath-injection.json` | `xpath-injection.txt` | 78 | XPath injection payloads for XML authentication bypass, data extraction, and blind testing |
| `xss.json` | `xss.txt` | 916 | Cross-Site Scripting payloads including reflection bypasses, event handlers, protocol handlers, and obfuscation techniques |
| `xxe.json` | `xxe.txt` | 46 | XML External Entity payloads for file disclosure, SSRF, OOB exfiltration, XInclude, and SVG/SOAP contexts |

> Paths above are relative: JSON files are under `payloads/`, text files are at the repository root and mirrored under `txt/`. For example: `https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/403-bypass.txt`.

## External Payload Sources

`external-sources.json` links curated third-party payload and wordlist repositories, including:

- [SecLists](https://github.com/danielmiessler/SecLists) — wordlists, content discovery, DNS, LFI, usernames, passwords
- [Payloads All The Things](https://github.com/swisskyrepo/PayloadsAllTheThings) — web payloads and bypass cheat sheets
- [HackTricks](https://github.com/HackTricks-wiki/hacktricks) — community pentest wiki for web, cloud, CI/CD, and platform-specific bypasses
- [ProjectDiscovery Nuclei Templates](https://github.com/projectdiscovery/nuclei-templates) — YAML templates for CVEs, exposures, misconfigurations, and DAST fuzzing
- [OWASP Web Security Testing Guide](https://github.com/OWASP/wstg) and [OWASP Cheat Sheet Series](https://github.com/OWASP/CheatSheetSeries) — testing methodology and remediation guidance
- [AllAboutBugBounty](https://github.com/daffainfo/AllAboutBugBounty), [EdOverflow Bug Bounty Cheatsheet](https://github.com/EdOverflow/bugbounty-cheatsheet), and [OneListForAll](https://github.com/six2dez/OneListForAll) — bypasses, payload notes, and modern fuzzing wordlists
- [NahamSec Resources](https://github.com/nahamsec/Resources-for-Beginner-Bug-Bounty-Hunters) and [Hacker101](https://github.com/Hacker0x01/hacker101) — learning paths, videos, and practice labs
- [InfoSecWarrior Offensive Payloads](https://github.com/InfoSecWarrior/Offensive-Payloads) — plain-text XSS/SQLi/SSRF/LFI/command-injection lists
- [PayloadBox SQL Injection Payload List](https://github.com/payload-box/sql-injection-payload-list) — per-database SQLi lists
- [fuzzdb](https://github.com/fuzzdb-project/fuzzdb), [1N3 IntruderPayloads](https://github.com/1N3/IntruderPayloads), [Bo0oM fuzz.txt](https://github.com/Bo0oM/fuzz.txt), [fuzzDicts](https://github.com/TheKingOfDuck/fuzzDicts), [Assetnote Wordlists](https://github.com/assetnote/wordlists), and more

The payload index page fetches `external-sources.json` dynamically and renders quick-grab links with copyable `curl` commands. A scheduled GitHub Action (`.github/workflows/refresh-external-sources.yml`) refreshes star counts, update dates, and default branches weekly; run it manually with **Actions → Refresh External Sources Metadata → Run workflow**.

---

## Payload JSON Format

Every file in `payloads/` follows this structure:

```json
{
  "name": "SQL Injection",
  "version": "1.0.0",
  "updated": "2026-12-23",
  "category": "sql-injection",
  "description": "SQL Injection payloads for database testing",
  "payloads": [
    "' OR '1'='1",
    "' OR 1=1--",
    "admin'--"
  ]
}
```

## Manifest Metadata

`manifest.json` carries structured metadata for every category so the extension can label, filter, and present payloads by context. Each entry in `files` includes:

| Field | Meaning |
|-------|---------|
| `kind` | `payloads` (test payloads), `wordlist` (fuzzing/brute-force input), `endpoints` (paths & URLs), or `dorks` (search queries) |
| `phase` | Testing phase: `recon`, `auth`, `injection`, `client`, `protocol`, or `infra` (definitions in top-level `phases`) |
| `cwe` | Related CWE IDs for report writing and triage (may be empty for recon lists) |
| `contexts` | Injection contexts such as `html`, `attr`, `js`, `url`, `header`, `body`, `json`, `xml`, `sql`, `template`, `command`, `filename`, `host`, etc. |
| `deprecated` | `true` when a category is kept only for backward compatibility (the extension marks it) |
| `top` | Zero-based indices into `payloads` for a curated high-signal quick list (first 20 usable payloads) |

Top-level fields `schemaVersion`, `phases`, and `kinds` document the metadata vocabulary. Regenerate metadata (and verify every category is mapped) with:

```bash
node scripts/enrich-manifest.mjs
```

The script fails if a category in `manifest.json` has no metadata mapping or if a mapping references an unknown category.

## Host on GitHub Pages

This repository is designed to be hosted on GitHub Pages. Once hosted, the payloads and text files are fetched by the BountyChecklist extension or directly with `curl`/`wget`.

1. Push this repository to GitHub (`BountyChecklist-Payloads`)
2. Enable GitHub Pages in repository Settings → Pages → Source: `master` branch
3. Your payloads base URL will be:
   `https://thisisdarkstar.github.io/BountyChecklist-Payloads/`

Raw GitHub URLs also work:

- JSON: `https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/payloads/<file>.json`
- Text: `https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/<category>.txt` (mirror: `.../master/txt/<category>.txt`)
- Manifest: `https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/manifest.json`
- External sources: `https://raw.githubusercontent.com/thisisdarkstar/BountyChecklist-Payloads/master/external-sources.json`

## Update Extension Configuration

In `sidebar.js`, update the `PAYLOADS_URL` to your GitHub Pages URL:

```javascript
const PAYLOADS_URL = 'https://thisisdarkstar.github.io/BountyChecklist-Payloads/payloads/';
```
