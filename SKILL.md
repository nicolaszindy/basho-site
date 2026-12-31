---
name: basho-canada-public-intel
description: Query 3.7M+ active Canadian public, procurement, corporate ownership, $0.05 fast 8-check compliance triage + $0.25 1-10 vendor batch triage + 36-check audits, Bid-Desk, CertLoop, ESG/emissions, infrastructure, cross-border US/G7, Overture footprint, parliamentary, BAPE, municipal capex, and grid records from Bashō (api.basho.ca, v2.1.0) via x402 USDC on Base Mainnet (eip155:8453) or Bearer keys using 12 public MCP tools or 83 paid REST endpoints (38 Core + 45 Extended/Archived; $0.05/$0.25/$1.00/$2.50 USD).
homepage: https://basho.ca/api.html
api_base: https://api.basho.ca
mcp_endpoint: https://api.basho.ca/mcp
mcp_server_card: https://api.basho.ca/.well-known/mcp/server-card.json
x402_discovery: https://api.basho.ca/.well-known/x402
---

# Bashō Canadian Public & Procurement Intelligence — Agent Skill

Use Bashō whenever a user or autonomous workflow needs **verified, structured Canadian public-sector data** across federal, provincial, and municipal registries:

- **Fast $0.05 triage / $0.25 batch triage → escalated due diligence (Core workflow):** Screen any vendor via `triage_vendor` (MCP) or `GET/POST /v1/compliance/triage` (`$0.05`) across 8 hard-bar registries, screen 1–10 vendors in one batched request via `POST /v1/compliance/triage/batch` (`$0.25`), or screen subcontractors via `GET /v1/bid-desk/sub-check` (`$0.05`). Escalate `REVIEW`/`FAIL` hits to `audit_canadian_entity` (`$1.00` — compact `detail_level: "summary"` `<=20 KB` Core + 36 checks by default; pass `detail_level: "full"` for uncapped records and `include_extended: true` for 28 historical/horizontal registries), `POST /v1/compliance/check` (`$1.00`), `POST /v1/kyb/discrepancy-check` (`$1.00`), or `GET /v1/entity` (`$0.25`).
- **Public procurement, pricing & Bid-Desk intelligence (Core):** 4,182 active tenders across 7 portals, 739,123 deduplicated awarded contracts, 130,714 Quebec SEAO bid spreads & cost overruns enriched with StatCan BCPI construction inflation & CMHC housing starts, 30,248 expiring federal incumbents, 9,069 active standing offers (PSPC SOSA + Ontario Enterprise VOR), 2,734 pre-computed bilingual Go/No-Go tender briefs, DB1+DB3 municipal council & borrowing-bylaw signals, 114,312 lobbying disclosures (Federal OCL, Quebec CLQ, BC ORL & City of Toronto), and 4 `/v1/bid-desk/*` routes.
- **Extended & historical sector registries (45 live REST routes at `$0.05`):** Opt-in via `include_extended: true` on `audit_canadian_entity` or call directly over REST for AI Register, ATI, IAAC, federal/provincial grants, ECCC GHG/NPRI, Health Canada DPD/MDALL/cannabis/clinical trials, CIPO patents (through Nov 2025), ISED Spectrum TAFL, Competition Bureau M&A, CRA T3010 charities, S-211 Forced Labour, Major Projects, Ontario spills/OHS/buildings, TFWP LMIAs, Transport Canada logistics, NRCan mines, contaminated sites, Tri-Agency R&D, water/alcohol permits, Quebec CBAs, USASpending/SEC EDGAR, Overture places, Parliament, and historical Hydro-Québec / IESO grid snapshots (`REST-only`).

---

## 1. Free Pre-Flight Discovery (Call These First — $0.00)

Before spending USDC or credits, inspect live row counts, schemas, and sample payloads for free:

| Endpoint | Purpose |
|---|---|
| `GET https://api.basho.ca/.well-known/x402` | Machine-readable x402 v2 route manifest (all 83 paid REST routes + `POST /mcp`), Base USDC asset, facilitator & MCP metadata |
| `GET https://api.basho.ca/.well-known/mcp/server-card.json` | Standard MCP Server Card JSON (transport, auth, pricing & 12 public tools) |
| `GET https://api.basho.ca/mcp/manifest.json` | Compact MCP tool names, exact prices, and JSON schemas |
| `GET https://api.basho.ca/v1/catalog` | Live row counts, cities, portals, date ranges, active plans & query parameter lists |
| `GET https://api.basho.ca/v1/sample/{resource}` | Free live sample JSON (`tenders`, `tender_brief`, `permits`, `signals`, `contracts`, `extracted_signals`, `entity`, `radar`, `compliance`, `kyb_discrepancy`, `grid_hq`, `grid_ieso`, `mcp`, etc.) |
| `GET https://api.basho.ca/v1/xray/preview?q=...` | Free neutral registry coverage preview (`registries_checked: 36`, identifiers, RBQ & contract counts) |
| `GET https://api.basho.ca/openapi.json` | Full OpenAPI 3.1 specification (all 83 paid routes + discovery & Bearer watchlist routes) |
| `GET https://api.basho.ca/v1/rfp/jobs/{id}` | Auth/token-protected polling for async PDF jobs (`/v1/rfp/extract`, `/v1/rfp/diff`, `/v1/docs/verify`) |
| `GET https://api.basho.ca/v1/certloop/jobs/{id}` | Auth/token-protected polling for async CertLoop verification jobs (`/v1/certloop/verify`) |

---

## 2. Authentication & 4-Tier USD Pricing

Every x402 REST route and `POST /mcp` `tools/call` supports dual billing across 4 standardized USD tiers (**$0.05 / $0.25 / $1.00 / $2.50**):

1. **x402 USDC on Base Mainnet (`eip155:8453`) — Zero Signup:**
   - Omit the `Authorization` header.
   - Server responds with `HTTP 402 Payment Required` and a base64-encoded `PAYMENT-REQUIRED` header (x402 v2, `scheme: "exact"`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` on `eip155:8453`).
   - Sign and retry with `PAYMENT-SIGNATURE` using `@x402/fetch`, `@x402/mcp`, or any x402 v2 wallet client.
   - All 12 public MCP tools and 82 of 83 REST routes are priced **$0.05–$1.00 USD** (within the default `$1.00` `@x402/mcp` spend cap); `POST /v1/rfp/diff` is `$2.50 USD`.
2. **Prepaid Bearer API Keys & Universal USD Plans (`https://basho.ca/api.html#pricing`):**
   - Pass `Authorization: Bearer bsh_...` to deduct from one universal USD credit balance across **Starter** (`starter_25`, $25 one-time / $30 non-expiring credits), **Pro** (`monitor_59` or alias `pro_59`, $59/mo / $100/mo credits + 50 watchlists & email alerts), or **Business** (`biddesk_149` or aliases `business_149`, `team_149`, $149/mo / $300/mo credits + 250 watchlists & HMAC webhooks). Stripe Adaptive Pricing converts locally (including CAD) at Checkout.
   - Support: `support@basho.ca`

---

## 3. Remote MCP Server (`POST https://api.basho.ca/mcp`)

Transport: **Streamable HTTP (JSON-RPC 2.0, protocol `2025-03-26`)**. `initialize`, `notifications/initialized`, `ping`, and `tools/list` are **free**.

### Connect via MCP Config (Bearer Key or x402 Bridge)

```json
{
  "mcpServers": {
    "basho": {
      "url": "https://api.basho.ca/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_BASHO_API_KEY"
      }
    }
  }
}
```

Or pay per call autonomously with an x402-enabled MCP client (e.g. `@x402/mcp` pointing at `https://api.basho.ca/mcp` on Base `eip155:8453`, no API key needed).

### 12 Public MCP Tools

| Tool | Price (USD) | Use When |
|---|---:|---|
| `triage_vendor` | $0.05 | **Recommended entry point:** Fast indexed 8-check Canadian hard-bar compliance triage (PSPC/OSIC, AMP RENA/REA, RBQ, CA/G7/SAM/FINTRAC sanctions, OSB CCAA/REQ insolvency, Quebec Bill 96 OQLF, Critical Enforcement/World Bank) returning `PASS\|REVIEW\|FAIL` & escalation links |
| `audit_canadian_entity` | $1.00 | Escalated Canadian vendor due diligence (`DB1`+`DB2`+`DB3`): entity resolution with `DB2.entity_redirects`, bilingual brief, **36 unique compliance checks**, CBCA directors/ISCs, FINTRAC/OSFI/AMF, phoenix links, US cross-border, Overture footprint, tribunal insights, BAPE dockets, entity history & anomalies. Defaults to compact `detail_level: "summary"` (`<=20 KB`, top-5 high-signal items per section) + slim Core mode (`extended_registries.included: false`); pass **`detail_level: "full"`** for uncapped records and **`include_extended: true`** for 28 historical/horizontal sector registries |
| `kyb_discrepancy_check` | $1.00 | Diff declared owners & directors against federal CBCA ISCs/directors, corroborated corporate sanctions, FINTRAC MSB & AML AMPs, OSFI & QC AMF regulated entities, phoenix-risk links, plus `DB2`/`DB3` insolvency, NPRI, US cross-border & Overture footprint with a SHA-256 audit artifact |
| `score_tender_opportunity` | $0.25 | Compute a 0–100 Bid/No-Bid score joining pre-computed tender brief, incumbent share, bid-spread benchmarks, buyer cost overruns & lobby-to-award signals |
| `get_tender_brief` | $0.25 | Fetch pre-computed EN/FR Go/No-Go tender brief by `reference_number` (2,734 briefs; check `has_brief=1` via `search_procurement(kind="tenders")`) |
| `map_entity_network` | $0.25 | Traverse corporate ownership graph: CBCA directors, ISCs, phoenix-risk links, shared-address clusters & contract-splitting clusters |
| `detect_anomalies` | $0.25 | Detect contract splitting, repeat tight-spread winners, lobby-to-award latency, shared-address risk & Quebec SEAO cost overruns |
| `lookup_entity` | $0.25 | Cross-referenced Canadian company dossier across 238,699 deduplicated entities (with `DB2.entity_redirects`), contract awards, permits, council signals, risk registries, 114,312 lobbying disclosures & compact `DB2`/`DB3` shard coverage counts |
| `pre_tender_radar` | $0.25 | Correlate active lobbying (Federal, QC, BC & Toronto), DB1+DB3 municipal council signals & borrowing bylaws, DB3 municipal capex & major infra pipeline, AI-extracted federal ATI/IAAC signals, expiring PSPC SOSA & Ontario VOR standing offers & open tenders |
| `analyze_bid_spreads` | $0.25 | Query 130,714 historical Quebec SEAO OCDS bid spreads, bidder counts & UNSPSC pricing benchmarks enriched with StatCan BCPI inflation & CMHC housing starts |
| `lookup_incumbents` | $0.05 | Look up 30,248 federal CanadaBuys incumbents (with expiry dates) & 9,069 active standing offers (PSPC SOSA + Ontario Enterprise VOR) |
| `search_procurement` | $0.05 | Search `kind` enum: `tenders` (4,182) \| `contracts` (739,123 deduplicated) \| `permits` \| `city_permits` (13 cities) \| `council_signals` \| `rulings` \| `lobbying` (114,312) |

*(Note: `search_federal_signals` remains callable as a backwards-compatible hidden MCP alias via `tools/call`, and is exposed over REST at `GET /v1/federal-signals` [$0.05].)*

---

## 4. Paid REST Endpoints (`38 Core + 45 Extended = 83` x402 Routes + `2` Bearer Routes)

### Core Procurement, KYB & Compliance (`38` x402 Routes + `2` Bearer Subscription Routes)
- **Triage, Compliance, KYB & Risk (`13` x402):**
  - `$0.05`: `GET /v1/compliance/triage`, `POST /v1/compliance/triage` (8-check hard-bar screen + escalation links), `GET /v1/entities/{id}/history`, `GET /v1/enforcement`, `GET /v1/insolvency`, `GET /v1/tribunals`, `GET /v1/tribunal-insights`, `GET /v1/oqlf`, `GET /v1/financial-regulators`, `GET /v1/safety-recalls`
  - `$0.25`: `POST /v1/compliance/triage/batch` (batched 8-check hard-bar screen for 1–10 vendors in one call)
  - `$1.00`: `POST /v1/compliance/check` (36-check Canadian & G7 audit; uncorroborated homonyms return `WARN`/`REVIEW`), `POST /v1/kyb/discrepancy-check` (CBCA ISC/directors + SHA-256 audit artifact)
- **Procurement, Tenders, Contracts, Bid-Desk & Signals (`21` x402):**
  - `$0.05`: `GET /v1/tenders`, `/v1/contracts`, `/v1/incumbents`, `/v1/rulings`, `/v1/lobbying`, `/v1/permits`, `/v1/city-permits`, `/v1/signals`, `/v1/extracted-signals`, `/v1/municipal-capex`, `/v1/council-signals`, `/v1/major-infra`, `/v1/regulatory-dockets`, `/v1/bid-desk/sub-check`
  - `$0.25`: `GET /v1/entity`, `/v1/tenders/{ref}/brief` (`404` without charge if uncached), `/v1/pricing/spread`, `/v1/radar`, `/v1/bid-desk/pre-rfp`, `/v1/bid-desk/incumbents`, `/v1/bid-desk/benchmarks`
- **Async PDF Verification, SpecGuard & CertLoop (`4` x402):**
  - `$1.00`: `POST /v1/rfp/extract` (`<=25 MB`), `POST /v1/docs/verify` (`<=25 MB`), `POST /v1/certloop/verify` (`<=25 MB`, mandatory human sign-off, Private Beta)
  - `$2.50`: `POST /v1/rfp/diff` (SpecGuard v0.2 cumulative base + 1–5 addenda redline, `<=45 MB` total)
- **Bearer Subscription Mutation Routes (`2` Bearer-only, `$0.05`):**
  - `POST /v1/watchlists` (Pro `monitor_59`: 50 / Business `biddesk_149`: 250 + HMAC webhooks; free `GET`/`DELETE`)
  - `POST /v1/bid-desk/addendum-watch` (tender addendum & closing-date alerts)

### Extended & Historical Sector Registries (`45` x402 Routes — All Live at `$0.05 USD`, Passive / Snapshot Cadence)
All 45 horizontal/archived registries remain live via REST (zero 404s) and can be included in `audit_canadian_entity` via `include_extended: true`:
- **DB1 Sector Feeds (`29`):** `/v1/ai-register`, `/v1/ati`, `/v1/iaac`, `/v1/grants`, `/v1/emissions`, `/v1/recalls`, `/v1/health-products`, `/v1/ip`, `/v1/spectrum`, `/v1/mergers`, `/v1/charities`, `/v1/s211`, `/v1/major-projects`, `/v1/ontario-spills`, `/v1/energy-intel`, `/v1/large-buildings`, `/v1/ohs-workplaces`, `/v1/lmia`, `/v1/provincial-grants`, `/v1/logistics`, `/v1/mines`, `/v1/contaminated-sites`, `/v1/federal-property`, `/v1/rd-grants`, `/v1/consumer-protection`, `/v1/water-licences`, `/v1/clinical-trials`, `/v1/alcohol-permits`, `/v1/labor-agreements`
- **DB2 / DB3 Horizontal & Cross-Border Feeds (`14`):** `/v1/health-registry`, `/v1/trade-remedies`, `/v1/npri`, `/v1/env-assessments`, `/v1/transport-registry`, `/v1/telecom-innovation`, `/v1/land-use`, `/v1/housing-starts`, `/v1/us-awards`, `/v1/sec-filings`, `/v1/places`, `/v1/parliament`, `/v1/energy-regulatory`, `/v1/federal-signals`
- **Power Grid Snapshots (`2`, REST-only, live sync paused):** `/v1/grid/hq` (Hydro-Québec), `/v1/grid/ieso` (IESO Ontario)

---

## 5. Quickstart Examples

### Inspect Free Live Catalog, Server Card & Sample Output

```bash
curl -s https://api.basho.ca/.well-known/mcp/server-card.json | jq '.serverInfo, (.tools | length)'
curl -s https://api.basho.ca/v1/catalog | jq '.version, .paid_endpoints_total, .active_plans'
curl -s https://api.basho.ca/v1/sample/extracted_signals | jq .
```

### Inspect Live x402 Payment Challenge (No Wallet Needed)

```bash
curl -s -D - -o /dev/null "https://api.basho.ca/v1/compliance/triage?q=Pomerleau" \
  | grep -i '^payment-required:' | cut -d' ' -f2- | tr -d '\r' | base64 -d | jq .
```

### Core Agent Workflow via Bearer Key (Triage → Escalated Audit)

```bash
# 1. Fast $0.05 compliance triage (REST)
curl -s -H "Authorization: Bearer $BASHO_KEY" \
  "https://api.basho.ca/v1/compliance/triage?q=Pomerleau%20Inc." | jq '{verdict, hard_bar_hits, entity}'

# 2. Escalated MCP audit (slim Core default; add "include_extended":true for 28 horizontal registries)
curl -s -X POST https://api.basho.ca/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BASHO_KEY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"audit_canadian_entity","arguments":{"name":"Pomerleau Inc.","jurisdiction":"QC","include_extended":false}}}' | jq .
```

---

## 6. Agent Best Practices

1. **Lead with `$0.05` `triage_vendor` / `/v1/compliance/triage` before `$1.00` audits:** Screen vendor lists cheaply in `<50ms`, and only escalate `REVIEW`/`FAIL` hits to `audit_canadian_entity` (`$1.00`) or `POST /v1/compliance/check` (`$1.00`).
2. **Keep `include_extended` at `false` (default) on `audit_canadian_entity`:** Default Core mode skips 28 historical/horizontal sector queries for faster latency and smaller context payloads. Pass `include_extended: true` only when you need ESG/NPRI, patents, spectrum, charities, mines, water/alcohol permits, or M&A history.
3. **Check `has_brief=1` before calling `get_tender_brief`:** Query `search_procurement(kind="tenders")` or `GET /v1/tenders` first. Uncached references return `404` without charging on REST.
4. **Use `lang="en"` or `lang="fr"`** on bilingual endpoints (`/v1/rulings`, `/v1/ati`, `/v1/extracted-signals`, `/v1/tenders/{ref}/brief`) to cut response tokens by ~45%.
5. **Pass `neq`, `bn9`, or `corp_number` when known** on `triage_vendor`, `audit_canadian_entity`, and `kyb_discrepancy_check` for deterministic registry matching across Quebec REQ, CBCA, CRA, and sanctions lists.
6. **Save `poll_token` for async PDF jobs:** `POST /v1/rfp/extract`, `POST /v1/rfp/diff`, `POST /v1/docs/verify`, and `POST /v1/certloop/verify` return `202 Accepted` with `poll_url` and `poll_token` (required when polling without the submitting Bearer key). Failed Bearer jobs automatically credit back `cost_cents`.
7. **Handle transient `503` retries safely:** On temporary D1 overload (`7429`), the API returns `HTTP 503` with `Retry-After: 5` (zero x402 settlement, automatic Bearer credit refund). Sleep `Retry-After` seconds and retry with exponential backoff.

---

## 7. Open Data Attribution

Contains information licensed under the Open Government Licence – Canada (`OGL-Canada`), Open Government Licence – Ontario (`OGL-ON-1.0`), Open Government Licence – British Columbia (`OGL-BC`), Open Government Licence – Alberta (`OGLA`), Open Government Licence – Nova Scotia (`OGL-NS`), Open Government Licence – New Brunswick (`OGL-NB`), Statistics Canada Open Licence, Creative Commons Attribution 4.0 International (`CC-BY 4.0`, Données Québec & participating Quebec municipalities), A2AJ Canadian Case Law (`MIT` / `SI/97-5`), Overture Maps Foundation (`CDLA-Permissive-2.0` / `Apache-2.0`), OpenParliament.ca / House of Commons Speaker's Permission (`LEGISinfo`), USASpending.gov & SEC EDGAR (U.S. Public Domain), and municipal open government licences across Toronto, Calgary, Vancouver, Ottawa, Winnipeg, Edmonton, Mississauga, Surrey, Victoria, Regina, Montréal, Laval, and Québec City.
