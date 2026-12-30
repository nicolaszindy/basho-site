---
name: basho-canada-public-intel
description: Query 3.7M+ active Canadian public, procurement, corporate ownership, compliance (36 unique checks), Bid-Desk, CertLoop, ESG/emissions, infrastructure, cross-border US/G7, Overture footprint, parliamentary, BAPE, municipal capex, and grid records from Bashō (api.basho.ca, v2.0.2) via x402 USDC on Base Mainnet (eip155:8453) or Bearer keys using 12 public MCP tools or 80 paid REST endpoints ($0.05/$0.25/$1.00/$2.50 USD).
homepage: https://basho.ca/api.html
api_base: https://api.basho.ca
mcp_endpoint: https://api.basho.ca/mcp
mcp_server_card: https://api.basho.ca/.well-known/mcp/server-card.json
x402_discovery: https://api.basho.ca/.well-known/x402
---

# Bashō Canadian Public & Procurement Intelligence — Agent Skill

Use Bashō whenever a user or autonomous workflow needs **verified, structured Canadian public-sector data** across federal, provincial, and municipal registries:

- **Public procurement, pricing & Bid-Desk intelligence:** 4,113 active tenders across 7 portals, 738,242 deduplicated awarded contracts, 130,603 Quebec SEAO bid spreads & cost overruns enriched with StatCan BCPI construction inflation & CMHC housing starts, 30,231 expiring federal incumbents, 9,069 active standing offers (PSPC SOSA + Ontario Enterprise VOR), 2,398 pre-computed bilingual Go/No-Go tender briefs, DB1+DB3 municipal council & borrowing-bylaw signals, 3,919 AI-extracted ATI/IAAC/council procurement signals, and 4 focused `/v1/bid-desk/*` routes.
- **Canadian vendor due diligence, KYB & 36-check compliance:** 244,266 deduplicated Canadian entities (`NEQ` / `BN9` / `corp_number`, with `DB2.entity_redirects`), CBCA directors & Individuals with Significant Control (ISCs), corroborated Canadian & G7 sanctions (`US CSL`, `UK FCDO`, `EU FSF`, `OFAC`, `SEMA`, `UN`), US `SAM.gov` exclusions, World Bank/MDB debarments, FINTRAC MSB registry & AML AMPs, OSFI & Quebec AMF regulated institutions, Quebec Bill 96 / OQLF francisation (incl. non-compliant hard FAIL under s. 152.1 / s. 204.29), S-211 Forced Labour Act filings, Competition Bureau M&A reviews, CRA T3010 charity financials, ISED Spectrum TAFL, CIPO corporate patent portfolios (through Nov 2025), Health Canada DPD/MDALL/cannabis/clinical trials & recalls, Transport Canada VRDB recalls & logistics, 54,936 RBQ licences, `DB2` OSB CCAA/BIA insolvency & QC MAPAQ convictions, CITT/CT tribunal insights, OrgBook BC v4, phoenix-risk links, and procurement anomalies.
- **Regulatory, ESG/emissions, infrastructure & energy feeds:** Federal/QC/ON AI Register, Access to Information (ATI) summaries, IAAC environmental assessments, 4,616 Major Projects (FED/AB/BC/ON/QC), mines & critical minerals, ECCC + ON GHG facility emissions & NPRI releases, Ontario ECR/Spills/Large Buildings/OHS, federal & provincial grants, 13-city building permits, 114,240 lobbying disclosures (Federal OCL, Quebec CLQ, BC ORL & City of Toronto), DB3 Overture commercial places/Parliament/BAPE dockets/municipal capex/major infra, USASpending.gov & SEC EDGAR cross-border feeds, and historical Hydro-Québec / IESO Ontario grid snapshot telemetry (live sync paused, `REST-only`).

---

## 1. Free Pre-Flight Discovery (Call These First — $0.00)

Before spending USDC or credits, inspect live row counts, schemas, and sample payloads for free:

| Endpoint | Purpose |
|---|---|
| `GET https://api.basho.ca/.well-known/x402` | Machine-readable x402 v2 route manifest (all 80 paid REST routes + `POST /mcp`), Base USDC asset, facilitator & MCP metadata |
| `GET https://api.basho.ca/.well-known/mcp/server-card.json` | Standard MCP Server Card JSON (transport, auth, pricing & 12 public tools) |
| `GET https://api.basho.ca/mcp/manifest.json` | Compact MCP tool names, exact prices, and JSON schemas |
| `GET https://api.basho.ca/v1/catalog` | Live row counts, cities, portals, date ranges, active plans & query parameter lists |
| `GET https://api.basho.ca/v1/sample/{resource}` | Free live sample JSON (`tenders`, `tender_brief`, `permits`, `signals`, `contracts`, `extracted_signals`, `entity`, `radar`, `compliance`, `kyb_discrepancy`, `grid_hq`, `grid_ieso`, `mcp`, etc.) |
| `GET https://api.basho.ca/v1/xray/preview?q=...` | Free neutral registry coverage preview (`registries_checked: 36`, identifiers, RBQ & contract counts) |
| `GET https://api.basho.ca/openapi.json` | Full OpenAPI 3.1 specification (all 80 paid routes + discovery & Bearer watchlist routes) |
| `GET https://api.basho.ca/v1/rfp/jobs/{id}` | Auth/token-protected polling for async PDF jobs (`/v1/rfp/extract`, `/v1/rfp/diff`, `/v1/docs/verify`) |
| `GET https://api.basho.ca/v1/certloop/jobs/{id}` | Auth/token-protected polling for async CertLoop verification jobs (`/v1/certloop/verify`) |

---

## 2. Authentication & 4-Tier USD Pricing

Every x402 REST route and `POST /mcp` `tools/call` supports dual billing across 4 standardized USD tiers (**$0.05 / $0.25 / $1.00 / $2.50**):

1. **x402 USDC on Base Mainnet (`eip155:8453`) — Zero Signup:**
   - Omit the `Authorization` header.
   - Server responds with `HTTP 402 Payment Required` and a base64-encoded `PAYMENT-REQUIRED` header (x402 v2, `scheme: "exact"`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` on `eip155:8453`).
   - Sign and retry with `PAYMENT-SIGNATURE` using `@x402/fetch`, `@x402/mcp`, or any x402 v2 wallet client.
   - All 12 public MCP tools and 79 of 80 REST routes are priced **$0.05–$1.00 USD** (within the default `$1.00` `@x402/mcp` spend cap); `POST /v1/rfp/diff` is `$2.50 USD`.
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
| `audit_canadian_entity` | $1.00 | Full Canadian vendor due diligence (`DB1`+`DB2`+`DB3`): entity resolution with `DB2.entity_redirects`, bilingual brief, **36 unique compliance checks** (OSIC, AMP RENA/REA, RBQ, REQ/Insolvency, `DB2_OSB_CCAA`, `DB2_QC_MAPAQ`, `DB2_HC_RECALL`, `DB2_COMPETITION_TRIBUNAL`, `DB2_CITT_PROCUREMENT`, G7 `DB2_GLOBAL_SANCTIONS`, `DB2_SAM_EXCLUSIONS`, `DB2_MULTILATERAL_DEBARMENTS`, OQLF Bill 96 s. 152.1 / s. 204.29, CNESST, ON MLITSD/Env/OINP/PCC, FINTRAC/CNSC AMPs, CER, ESDC TFWP, HC/CFIA, AB Env, OrgBook BC v4), US cross-border, Overture footprint, NPRI, tribunal insights, BAPE dockets, entity history & anomalies |
| `kyb_discrepancy_check` | $1.00 | Diff declared owners & directors against federal CBCA ISCs/directors, corroborated corporate sanctions, FINTRAC MSB & AML AMPs, OSFI & QC AMF regulated entities, phoenix-risk links, plus `DB2`/`DB3` insolvency, NPRI, US cross-border & Overture footprint with a SHA-256 audit artifact |
| `score_tender_opportunity` | $0.25 | Compute a 0–100 Bid/No-Bid score joining pre-computed tender brief, incumbent share, bid-spread benchmarks, buyer cost overruns & lobby-to-award signals |
| `get_tender_brief` | $0.25 | Fetch pre-computed EN/FR Go/No-Go tender brief by `reference_number` (2,398 briefs; check `has_brief=1` via `search_procurement(kind="tenders")`) |
| `map_entity_network` | $0.25 | Traverse corporate ownership graph: CBCA directors, ISCs, phoenix-risk links, shared-address clusters & contract-splitting clusters |
| `detect_anomalies` | $0.25 | Detect contract splitting, repeat tight-spread winners, lobby-to-award latency, shared-address risk & Quebec SEAO cost overruns |
| `lookup_entity` | $0.25 | Cross-referenced Canadian company dossier across 244,266 deduplicated entities (with `DB2.entity_redirects`), contract awards, permits, council signals, risk registries, 114,240 lobbying disclosures & compact `DB2`/`DB3` shard coverage counts |
| `pre_tender_radar` | $0.25 | Correlate active lobbying (Federal, QC, BC & Toronto), DB1+DB3 municipal council signals & borrowing bylaws, DB3 municipal capex & major infra pipeline, AI-extracted federal ATI/IAAC signals, expiring PSPC SOSA & Ontario VOR standing offers & open tenders |
| `analyze_bid_spreads` | $0.25 | Query 130,603 historical Quebec SEAO OCDS bid spreads, bidder counts & UNSPSC pricing benchmarks enriched with StatCan BCPI inflation & CMHC housing starts |
| `lookup_incumbents` | $0.05 | Look up 30,231 federal CanadaBuys incumbents (with expiry dates) & 9,069 active standing offers (PSPC SOSA + Ontario Enterprise VOR) |
| `search_federal_signals` | $0.05 | Search 37 Canadian federal & provincial signal datasets (`ai_register`, `ati`, `iaac`, `grants`, `cer_energy`, `extracted_signals`, `ghgrp`, `npri`, `ontario_ecr`, `ontario_buildings`, `ontario_ohs`, `macro_construction`, `hc_products`, `hc_recalls`, `tc_recalls`, `mergers`, `charity_financials`, `spectrum`, `cipo_patents`, `s211`, `major_projects`, `ontario_spills`, `tfwp_lmias`, `provincial_grants`, `tc_logistics`, `hc_cannabis`, `nrcan_mines`, `contaminated_sites`, `federal_property`, `nserc_rd`, `oqlf`, `financial_regulators`, `consumer_protection`, `water_licences`, `clinical_trials`, `alcohol_permits`, `labor_agreements`) |
| `search_procurement` | $0.05 | Search `kind` enum: `tenders` (4,113) \| `contracts` (738,242 deduplicated) \| `permits` \| `city_permits` (13 cities) \| `council_signals` \| `rulings` \| `lobbying` (114,240) |

---

## 4. Paid REST Endpoints (80 x402 Routes + 2 Bearer Subscription Routes)

### Tier 1 — $0.05 USD (66 Raw Lookup & Signal Routes)
- **Procurement & Civic (DB1):** `GET /v1/permits`, `/v1/signals`, `/v1/contracts`, `/v1/tenders`, `/v1/incumbents`, `/v1/rulings`, `/v1/lobbying`, `/v1/city-permits`, `/v1/extracted-signals`
- **Federal & Provincial Datasets (DB1):** `GET /v1/ai-register`, `/v1/ati`, `/v1/iaac`, `/v1/grants`, `/v1/emissions`, `/v1/recalls`, `/v1/health-products`, `/v1/ip`, `/v1/spectrum`, `/v1/mergers`, `/v1/charities`, `/v1/s211`, `/v1/major-projects`, `/v1/ontario-spills`, `/v1/energy-intel`, `/v1/large-buildings`, `/v1/ohs-workplaces`, `/v1/lmia`, `/v1/provincial-grants`, `/v1/logistics`, `/v1/mines`, `/v1/contaminated-sites`, `/v1/federal-property`, `/v1/rd-grants`, `/v1/oqlf`, `/v1/financial-regulators`, `/v1/consumer-protection`, `/v1/water-licences`, `/v1/clinical-trials`, `/v1/alcohol-permits`, `/v1/labor-agreements`, `/v1/federal-signals`
- **Power Grids (REST-Only):** `GET /v1/grid/hq` (Hydro-Québec), `GET /v1/grid/ieso` (IESO Ontario)
- **Regulatory, Insolvency & Cross-Border (DB2):** `GET /v1/enforcement`, `/v1/safety-recalls`, `/v1/health-registry`, `/v1/tribunals`, `/v1/insolvency`, `/v1/trade-remedies`, `/v1/npri`, `/v1/env-assessments`, `/v1/transport-registry`, `/v1/telecom-innovation`, `/v1/land-use`, `/v1/housing-starts`, `/v1/us-awards`, `/v1/sec-filings`, `/v1/entities/{id}/history`, `/v1/energy-regulatory`
- **Civic, Footprint & Legal Intelligence (DB3):** `GET /v1/places`, `/v1/parliament`, `/v1/tribunal-insights`, `/v1/municipal-capex`, `/v1/regulatory-dockets`, `/v1/major-infra`, `/v1/council-signals`

### Tier 2 — $0.25 USD (8 Composite Intelligence & Bid-Desk Routes)
- `GET /v1/entity` — Cross-referenced company dossier across 244,266 deduplicated entities + DB2/DB3 shard counts
- `GET /v1/radar` — Cross-dataset pre-tender convergence radar
- `GET /v1/pricing/spread` — 130,603 Quebec SEAO bid spreads + StatCan BCPI / CMHC inflation
- `GET /v1/tenders/{ref}/brief` — 2,398 pre-computed EN/FR Go/No-Go briefs (`404` without charge if uncached)
- `GET /v1/bid-desk/pre-rfp` — Municipal borrowing bylaws, capital budgets, BAPE dockets & council pipeline
- `GET /v1/bid-desk/incumbents` — Expiring incumbent awards & standing offers for renewal capture
- `GET /v1/bid-desk/benchmarks` — SEAO bid-spread benchmarks, buyer overruns & BCPI cost escalation
- `GET /v1/bid-desk/sub-check` — Rapid subcontractor triage (RBQ status, AMP/OSIC flags & contract history)

### Tier 3 — $1.00 USD (5 Compliance, KYB & Document Verification Routes)
- `POST /v1/compliance/check` — 36-check Canadian & G7 contractor compliance audit (uncorroborated homonyms return `WARN`/`REVIEW`, never false `CRITICAL`/`FAIL`)
- `POST /v1/kyb/discrepancy-check` — CBCA ISC/directors, corroborated corporate sanctions, FINTRAC MSB/AMPs, OSFI/AMF & phoenix links with SHA-256 audit artifact
- `POST /v1/rfp/extract` — Async Canadian RFP PDF extraction into structured Go/No-Go JSON (`<=25 MB`)
- `POST /v1/docs/verify` — Async bilingual compliance document & Quebec Bill 96 PDF verification (`<=25 MB`)
- `POST /v1/certloop/verify` — Async CertLoop 3-stage COI / CNESST / WSIB PDF verification (`<=25 MB`, mandatory human sign-off, Private Beta)

### Tier 4 — $2.50 USD (1 Multi-Document Diff Route)
- `POST /v1/rfp/diff` — Async SpecGuard v0.2 cumulative RFP base vs. 1–5 addenda redline (`<=45 MB` total, scanned-page OCR warnings & verbatim citations)

### Bearer Subscription Mutation Routes ($0.05 USD, Requires Eligible Subscription Plan)
- `POST /v1/watchlists` — Entity state-change alerts (`monitor_59` Pro: 50 / `biddesk_149` Business: 250; HTTPS HMAC webhooks require Business `biddesk_149`; free `GET`/`DELETE`)
- `POST /v1/bid-desk/addendum-watch` — Tender addendum/closing-date watch alerts (50 on Pro, 250 + HMAC webhooks on Business)

---

## 5. Quickstart Examples

### Inspect Free Live Catalog, Server Card & Sample Output

```bash
curl -s https://api.basho.ca/.well-known/mcp/server-card.json | jq '.serverInfo, (.tools | length)'
curl -s https://api.basho.ca/v1/catalog | jq '.paid_endpoints_total, .active_plans'
curl -s https://api.basho.ca/v1/sample/extracted_signals | jq .
```

### Inspect Live x402 Payment Challenge (No Wallet Needed)

```bash
curl -s -D - -o /dev/null "https://api.basho.ca/v1/tenders?q=HVAC&limit=5" \
  | grep -i '^payment-required:' | cut -d' ' -f2- | tr -d '\r' | base64 -d | jq .
```

### Call via Bearer Key (REST or MCP)

```bash
# REST
curl -s -H "Authorization: Bearer $BASHO_KEY" \
  "https://api.basho.ca/v1/bid-desk/pre-rfp?province=QC&limit=5" | jq .

# MCP tools/call
curl -s -X POST https://api.basho.ca/mcp \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BASHO_KEY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"pre_tender_radar","arguments":{"q":"water","region":"Quebec","days":90,"limit":5}}}' | jq .
```

---

## 6. Agent Best Practices

1. **Check `has_brief=1` before calling `get_tender_brief`:** Query `search_procurement(kind="tenders")` or `GET /v1/tenders` first. Uncached references return `404` without charging on REST.
2. **Use `lang="en"` or `lang="fr"`** on bilingual endpoints (`/v1/rulings`, `/v1/ati`, `/v1/extracted-signals`, `/v1/tenders/{ref}/brief`) to cut response tokens by ~45%.
3. **Pass `neq`, `bn9`, or `corp_number` when known** on `audit_canadian_entity` and `kyb_discrepancy_check` for deterministic registry matching across Quebec REQ, CBCA, CRA, and sanctions lists.
4. **Save `poll_token` for async PDF jobs:** `POST /v1/rfp/extract`, `POST /v1/rfp/diff`, `POST /v1/docs/verify`, and `POST /v1/certloop/verify` return `202 Accepted` with `poll_url` and `poll_token` (required when polling without the submitting Bearer key). Failed Bearer jobs automatically credit back `cost_cents`.
5. **Handle transient `503` retries safely:** On temporary D1 overload (`7429`), the API returns `HTTP 503` with `Retry-After: 5` (zero x402 settlement, automatic Bearer credit refund). Sleep `Retry-After` seconds and retry with exponential backoff.

---

## 7. Open Data Attribution

Contains information licensed under the Open Government Licence – Canada (`OGL-Canada`), Open Government Licence – Ontario (`OGL-ON-1.0`), Open Government Licence – British Columbia (`OGL-BC`), Open Government Licence – Alberta (`OGLA`), Open Government Licence – Nova Scotia (`OGL-NS`), Open Government Licence – New Brunswick (`OGL-NB`), Statistics Canada Open Licence, Creative Commons Attribution 4.0 International (`CC-BY 4.0`, Données Québec & participating Quebec municipalities), A2AJ Canadian Case Law (`MIT` / `SI/97-5`), Overture Maps Foundation (`CDLA-Permissive-2.0` / `Apache-2.0`), OpenParliament.ca / House of Commons Speaker's Permission (`LEGISinfo`), USASpending.gov & SEC EDGAR (U.S. Public Domain), and municipal open government licences across Toronto, Calgary, Vancouver, Ottawa, Winnipeg, Edmonton, Mississauga, Surrey, Victoria, Regina, Montréal, Laval, and Québec City.
