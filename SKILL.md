---
name: basho-canada-public-intel
description: Query 3.3M+ Canadian public, procurement, corporate ownership, compliance (16 registries), workforce (TFWP), AB/QC provincial grants, logistics/vessels, mining (NRCan 900A), FCSI contaminated sites, DFRP real property & PSPC surplus, NSERC R&D partners, energy/CER, DFO (snapshot through Jun 2023), ESG/emissions, ON large buildings/OHS/spills, S-211, NRCan/AB/BC major projects, health-product/cannabis/recall, macro, permit, and grid records from Bashō (api.basho.ca) via x402 USDC on Base Mainnet (eip155:8453) or Bearer keys using 12 MCP tools or 48 REST endpoints.
homepage: https://basho.ca
api_base: https://api.basho.ca
mcp_endpoint: https://api.basho.ca/mcp
x402_discovery: https://api.basho.ca/.well-known/x402
---

# Bashō Canadian Public & Procurement Intelligence — Agent Skill

Use Bashō whenever a user or autonomous workflow needs **verified, structured Canadian public-sector data** across federal, provincial, and municipal registries:

- **Public procurement, pricing & macro intelligence:** Active tenders (7 portals), 1M+ awarded contracts, 130K+ Quebec SEAO bid spreads & cost overruns enriched with 39,638 StatCan BCPI construction inflation & CMHC housing starts rows, 30K+ federal incumbents, 9,043 active standing offers (PSPC SOSA + 1,841 Ontario Enterprise VOR), pre-computed bilingual Go/No-Go tender briefs, council capital signals, and AI-extracted ATI/IAAC procurement signals.
- **Canadian vendor due diligence, KYB & compliance:** 236K+ resolved Canadian entities (`NEQ` / `BN9` / `corp_number`), CBCA directors & Individuals with Significant Control (ISCs), SEMA/OFAC/UN sanctions, FINTRAC MSB registry & 93 FINTRAC AML monetary penalties (AMPs), 10 CNSC nuclear safety AMPs, 1,341 OSFI federally regulated financial institutions & pension plans, 13,214 Public Safety Canada S-211 Forced Labour Act filings (2024–2026), 2,565 Competition Bureau M&A merger reviews (2015–2026), 85,529 CRA T3010 charity financial filings (by `BN9`/`BN15`), 47,534 ISED Spectrum TAFL RF licences (aggregated from 899K rows), 30,590 CIPO corporate patent portfolios (PT_main/PT_party through Oct 2024 + 51 weekly grants through Nov 18, 2025; CSVs frozen upstream), 47,823 Health Canada marketed DPD drugs (13,421) & active MDALL medical device licences (34,402), 34,571 Canada Recalls/Safety Alerts, 10,762 Transport Canada VRDB vehicle/equipment recalls (>=2020), RBQ licences, Quebec AMP RENA/REA, Federal OSIC debarment, Quebec REQ status, OSB CCAA insolvencies, CNESST & Ontario MLITSD OHS convictions, OrgBook BC, phoenix-risk links, and procurement anomalies.
- **Regulatory, ESG/emissions, infrastructure & energy feeds:** Federal/QC/ON AI Register (1,153), Access to Information (ATI) summaries, IAAC environmental assessments, Major Projects (4,611: FED/AB/BC/ON/QC), mines & critical minerals (896), ECCC + ON GHG facility emissions (9,602: FED 9,168 + ON O. Reg. 390/18 434), full ECCC NPRI facility pollutant releases (124,065 rows across all 8,840 Canadian facilities >=2023), Ontario MECP Environmental Spills (21,223 rows, 2023–2025), federal grants (>=\$100K CAD), CFIA AMPs, CER pipeline incidents, 33.4K+ municipal building permits (13 cities), 109,358 lobbying disclosures (Federal OCL, Quebec CLQ, BC ORL & City of Toronto), and hourly Hydro-Québec / IESO Ontario grid telemetry.

---

## 1. Free Pre-Flight Discovery (Call These First — \$0.00)

Before spending USDC or credits, inspect live row counts, schemas, and sample payloads for free:

| Endpoint | Purpose |
|---|---|
| `GET https://api.basho.ca/.well-known/x402` | Machine-readable x402 v2 route manifest, Base USDC asset, facilitator & MCP metadata |
| `GET https://api.basho.ca/v1/catalog` | Live row counts, cities, portals, date ranges & query parameter lists |
| `GET https://api.basho.ca/v1/sample/{resource}` | Free live sample JSON (`tenders`, `tender_brief`, `permits`, `signals`, `contracts`, `extracted_signals`, `osfi_entities`, `eccc_ghgrp`, `eccc_npri`, `macro_construction`, `hc_products`, `hc_cannabis`, `hc_recalls`, `tc_recalls`, `mergers`, `charity_financials`, `spectrum`, `cipo_patents`, `s211`, `major_projects`, `ontario_spills`, `cer_energy`, `dfo`, `ontario_buildings`, `ontario_ohs`, `tfwp_lmias`, `provincial_grants`, `tc_logistics`, `nrcan_mines`, `entity`, `radar`, `compliance`, `kyb_discrepancy`, `grid_hq`, `grid_ieso`, `mcp`, etc.) |
| `GET https://api.basho.ca/mcp/manifest.json` | Live MCP tool names, exact prices, and schemas |
| `GET https://api.basho.ca/openapi.json` | Full OpenAPI 3.1 specification |
| `GET https://api.basho.ca/v1/rfp/jobs/{id}` | Free polling for async PDF jobs (`/v1/rfp/extract`, `/v1/rfp/diff`, `/v1/docs/verify`) |

---

## 2. Authentication & Payment Rails

Every paid REST route and `POST /mcp` `tools/call` supports dual billing:

1. **x402 USDC on Base Mainnet (`eip155:8453`) — Zero Signup:**
   - Omit the `Authorization` header.
   - Server responds with `HTTP 402 Payment Required` and a base64-encoded `PAYMENT-REQUIRED` header (x402 v2, `scheme: "exact"`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` on `eip155:8453`, Bazaar discovery extension attached).
   - Sign and retry with `PAYMENT-SIGNATURE` using `@x402/fetch`, `@x402/mcp`, or any x402 v2 wallet client.
   - All 12 public MCP tools and all standard REST queries are priced **\$0.05–\$1.00 USD** (within the default `\$1.00` `@x402/mcp` spend cap).
2. **Prepaid Bearer API Keys:**
   - Pass `Authorization: Bearer bsh_...` to deduct from prepaid USD credits (no wallet required).

---

## 3. Remote MCP Server (`POST https://api.basho.ca/mcp`)

Transport: **Streamable HTTP (JSON-RPC 2.0, protocol `2025-03-26`)**. `initialize`, `notifications/initialized`, and `tools/list` are **free**.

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
| `audit_canadian_entity` | \$1.00 | Full Canadian vendor due diligence: entity brief, 16 registries (incl. RBQ/AMP/OSIC/REQ/CCAA/CNESST/QC MELCCFP/MAPAQ/CER/ON PCC/ESDC TFWP/OrgBook BC/ON OHS), FINTRAC MSB & 93 AML AMPs, 1,341 OSFI regulated entities, CBCA directors & ISCs, sanctions, TFWP LMIAs, AB provincial grants, TC logistics, HC cannabis, NRCan 900A mines, ECCC GHGRP & full NPRI emissions, HC DPD/MDALL & recalls, TC recalls, phoenix links, anomalies, lobbying, grants & incumbents |
| `kyb_discrepancy_check` | \$1.00 | Diff declared owners & directors against federal CBCA ISCs/directors, sanctions, FINTRAC MSB & 93 AML AMPs, 1,341 OSFI regulated entities & phoenix-risk links with a SHA-256 timestamped audit artifact |
| `score_tender_opportunity` | \$0.75 | Compute a 0–100 Bid/No-Bid score joining pre-computed tender brief, incumbent share, bid-spread benchmarks, buyer cost overruns & lobby-to-award signals |
| `get_tender_brief` | \$0.50 | Fetch pre-computed EN/FR Go/No-Go tender brief by `reference_number` (check `has_brief=1` first via `search_procurement(kind="tenders")`) |
| `map_entity_network` | \$0.50 | Traverse corporate ownership graph: CBCA directors, ISCs, phoenix-risk links, shared-address clusters & contract-splitting clusters |
| `detect_anomalies` | \$0.50 | Detect contract splitting, repeat tight-spread winners, lobby-to-award latency, shared-address risk & Quebec SEAO cost overruns |
| `lookup_entity` | \$0.25 | Fast Canadian company dossier across 236K+ entities, contract awards, permits, council signals, risk registries & 109K+ lobbying disclosures |
| `pre_tender_radar` | \$0.25 | Correlate active lobbying (Federal, QC, BC & Toronto), municipal council signals, AI-extracted federal ATI/IAAC signals, expiring PSPC SOSA & Ontario VOR standing offers & open tenders |
| `analyze_bid_spreads` | \$0.25 | Query 130K+ historical Quebec SEAO OCDS bid spreads, bidder counts & UNSPSC pricing benchmarks enriched with StatCan BCPI inflation & CMHC housing starts |
| `lookup_incumbents` | \$0.15 | Look up 30K+ federal CanadaBuys incumbents (with expiry dates) & 9,043 active standing offers (PSPC SOSA + 1,841 Ontario Enterprise VOR) |
| `search_federal_signals` | \$0.10 | Search 40 sources: `ai_register` \| `ati` \| `iaac` \| `grants` \| `cfia_amps` \| `cer_incidents` \| `cer_energy` \| `dfo` (snapshot through Jun 2023) \| `extracted_signals` \| `ghgrp` (9,602: FED+ON 390/18) \| `npri` \| `ontario_ecr` \| `ontario_buildings` \| `ontario_ohs` \| `macro_construction` \| `hc_products` \| `hc_recalls` \| `tc_recalls` \| `mergers` \| `charity_financials` \| `spectrum` \| `cipo_patents` \| `s211` \| `major_projects` (4,611: FED/AB/BC/ON/QC) \| `ontario_spills` \| `tfwp_lmias` \| `provincial_grants` (41,859 AB/QC/BC/ON/NS) \| `tc_logistics` (40,063) \| `hc_cannabis` \| `nrcan_mines` (896: NRCan+CM+QC SIGEOM) \| `contaminated_sites` (40,432 FED/QC/ON) \| `federal_property` \| `nserc_rd` (Tri-Agency 54,065) \| `oqlf` (15,550) \| `financial_regulators` (OSFI+487 QC AMF) \| `consumer_protection` (9,434 QC+346 ON+26 NS+26,264 trends) \| `water_licences` (11,347 AB+ON) \| `clinical_trials` (9,885) \| `alcohol_permits` (31,003 QC+BC) \| `labor_agreements` (8,484) |
| `search_procurement` | \$0.10 | Search `kind` enum: `tenders` \| `contracts` \| `permits` \| `city_permits` \| `council_signals` \| `rulings` \| `lobbying` |

---

## 4. Paid REST Endpoints (55 Routes)

| Method & Path | Price | Notes |
|---|---:|---|
| `GET /v1/contracts` | \$0.05 | 1M+ Federal, Quebec SEAO & municipal contract awards (`city`, `supplier`, `min_amount`, `q`) |
| `GET /v1/tenders` | \$0.05 | Active tenders across 7 portals (`source`, `category`, `q`; returns `has_brief`) |
| `GET /v1/grid/hq` | \$0.05 | **REST-only** — Hydro-Québec hourly demand, generation mix & imports/exports (`from`, `limit`) |
| `GET /v1/grid/ieso` | \$0.05 | **REST-only** — IESO Ontario hourly demand & generator output by fuel type (`from`, `fuel`, `limit`) |
| `GET /v1/permits` | \$0.10 | Scored commercial & multi-unit permits across 6 cities (`city`, `min_score`, `min_cost`, `trade`, `q`) |
| `GET /v1/signals` | \$0.10 | Council agendas, SQI Grands Projets (>\$20M) & Infrastructure Canada pipelines (>=\$1M) |
| `GET /v1/lobbying` | \$0.10 | 109,358 Federal OCL, Quebec CLQ (NEQ-linked), BC ORL & City of Toronto lobbying records |
| `GET /v1/ai-register` | \$0.10 | 1,153 public-sector AI systems (FED 412 + QC 738 + ON 3; `jurisdiction`, `org`, `status`, `q`) |
| `GET /v1/ati` | \$0.10 | Completed Federal Access to Information summaries (`org`, `year`, `q`, `lang`) |
| `GET /v1/iaac` | \$0.10 | 6.6K+ Federal IAAC impact assessment projects (`proponent`, `province`, `status`, `q`) |
| `GET /v1/grants` | \$0.10 | Federal grants & contributions >=\$100K CAD (`recipient`, `bn`, `province`, `org`, `min_value`) |
| `GET /v1/cfia-amps` | \$0.10 | CFIA Administrative Monetary Penalties enforcement notices |
| `GET /v1/cer-incidents` | \$0.10 | 2K+ Canada Energy Regulator pipeline incidents (`company`, `province`, `substance`, `year`) |
| `GET /v1/city-permits` | \$0.10 | 33,467 raw municipal building permits (13 cities; Laval thru Mar 2026) |
| `GET /v1/extracted-signals` | \$0.10 | 3.8K+ AI-extracted bilingual pre-RFP signals (`source_type=ati\|iaac\|council`, `min_score`, `since`, `lang`) |
| `GET /v1/emissions` | \$0.10 | ECCC + ON GHG (9,602 GHG filings: FED 9,168 + ON O. Reg. 390/18 434), full NPRI (124K+ rows across 8.8K+ facilities, `>=2023`) & Ontario ECR 2025 exceedances (`dataset=ghgrp\|npri\|ontario_ecr`) |
| `GET /v1/recalls` | \$0.10 | 45K+ recalls: 34.5K+ Canada Recalls & Safety Alerts (`hc`) + 10.7K+ Transport Canada VRDB (`tc`, `>=2020`) |
| `GET /v1/health-products` | \$0.10 | 48.7K+ Health Canada marketed DPD drugs (13.4K+), active MDALL medical device licences (34.4K+) & licensed cannabis producers (913; `registry=dpd\|mdall\|cannabis`) |
| `GET /v1/ip` | \$0.10 | 30,590 CIPO corporate patent portfolios (through Oct 2024 + 51 weekly grants through Nov 18, 2025; CSVs frozen upstream) |
| `GET /v1/spectrum` | \$0.10 | 47,534 ISED SMS TAFL aggregated RF licence profiles (899K+ raw stations) |
| `GET /v1/mergers` | \$0.10 | 2,565 Competition Bureau Merger Register M&A reviews (`2015–2026`) |
| `GET /v1/charities` | \$0.10 | 85,529 CRA T3010 charity financial summaries (`BN9`/`BN15`) |
| `GET /v1/s211` | \$0.10 | 13,214 Public Safety Canada S-211 Forced Labour Act filings (`2024–2026`) |
| `GET /v1/major-projects` | \$0.10 | 1,880 active capital projects (318 NRCan MPI + 936 AB `>=\$5M` + 626 BC `OGL-BC`) |
| `GET /v1/ontario-spills` | \$0.10 | 21,223 Ontario MECP environmental occurrences & spills (`2023–2025`) |
| `GET /v1/energy-intel` | \$0.10 | 9,481 CER pipeline O&M activities, financials & abandonment funding assurance |
| `GET /v1/dfo` | \$0.10 | 992 DFO Fisheries Act Registry authorizations (snapshot through Jun 2023) |
| `GET /v1/large-buildings` | \$0.10 | 8,482 Ontario large buildings (`>50K sq ft`) 2025 energy/water/GHG benchmarks |
| `GET /v1/ohs-workplaces` | \$0.10 | 33,051 Ontario 2025 named workplace OHS profiles (`100,481` orders) |
| `GET /v1/lmia` | \$0.10 | 157K+ ESDC TFWP Positive LMIA employers (`2024Q1–2026Q2`, aggregated) |
| `GET /v1/provincial-grants` | \$0.10 | 36,009 Alberta & Quebec FECC grant payments `>=\$25K CAD` (`jurisdiction=AB\|QC`) |
| `GET /v1/logistics` | \$0.10 | 38,715 Transport Canada Air Cargo Security members (`12,428`, entity-linked) & commercial Large Vessels (`26,292`, specs only — no owner column) |
| `GET /v1/mines` | \$0.10 | 641 NRCan 900A producing mines, smelters, refineries & Top 100 exploration |
| `GET /v1/contaminated-sites` | \$0.10 | 24,433 Federal Contaminated Sites Inventory (FCSI) sites (joins DFRP via `property_number`) |
| `GET /v1/federal-property` | \$0.10 | 20,028 DFRP federal real property & PSPC surplus properties for sale |
| `GET /v1/rd-grants` | \$0.10 | NSERC corporate R&D partners & research awards (`2021–2025`, entity-linked) |
| `GET /v1/federal-signals` | \$0.10 | Unified REST wrapper across all 33 federal/provincial signal datasets (mirrors `search_federal_signals`) |
| `GET /v1/rulings` | \$0.15 | Bilingual CITT & Quebec AMP procurement rulings (`jurisdiction`, `tribunal`, `topic`, `q`, `lang`) |
| `GET /v1/incumbents` | \$0.15 | Federal incumbent awards plus 9,043 PSPC SOSA & Ontario Enterprise VOR standing offers (`q`, `supplier`, `buyer`, `region`, `expiring_within_days`) |
| `GET /v1/entity` | \$0.25 | Cross-referenced contractor dossier (`name` required, optional `neq`) |
| `GET /v1/radar` | \$0.25 | Cross-dataset pre-tender radar (`q`, `region`, `institution`, `days`, `limit`) |
| `GET /v1/pricing/spread` | \$0.25 | 130K+ Quebec SEAO bid-spread benchmarks enriched with StatCan BCPI inflation & CMHC housing starts (`unspsc`, `buyer`, `city`, `min_bidders`, `q`) |
| `GET /v1/tenders/{ref}/brief` | \$0.50 | Pre-computed EN/FR Go/No-Go tender brief (`lang=en\|fr`; returns 404 without charging if uncached) |
| `POST /v1/compliance/check` | \$1.00 | Multi-registry Canadian contractor compliance audit (16 registries incl. ON MLITSD, FINTRAC AMPs, QC MELCCFP SAP/convictions, QC MAPAQ, CER non-compliances, ON Career College, ESDC TFWP non-compliant, OrgBook BC v4 + rulings); hard FAIL reserved for debarment/ineligibility/bankruptcy/bans, inspection findings return REVIEW |
| `POST /v1/kyb/discrepancy-check` | \$1.00 | KYB & beneficial ownership discrepancy check (CBCA, sanctions, FINTRAC MSB & 93 AMPs, 1,357 OSFI entities, phoenix links) with SHA-256 audit artifact |
| `POST /v1/docs/verify` | \$1.00 | Async bilingual compliance document & Quebec Bill 96 PDF verification (`multipart/form-data`) |
| `POST /v1/rfp/extract` | \$1.50 | Async Canadian RFP PDF extraction into structured Go/No-Go JSON (up to 25 MB, free polling) |
| `POST /v1/rfp/diff` | \$2.50 | Async RFP base vs. 1–5 addenda diff & clause risk extraction (up to 35 MB, free polling) |

---

## 5. Quickstart Examples

### Inspect Free Live Catalog & Sample Output

```bash
curl -s https://api.basho.ca/v1/catalog | jq '.endpoints.tenders.coverage_by_source'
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
  "https://api.basho.ca/v1/extracted-signals?source_type=iaac&min_score=3&limit=5" | jq .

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
4. **Poll async PDF jobs for free:** `POST /v1/rfp/extract`, `POST /v1/rfp/diff`, and `POST /v1/docs/verify` return `202 Accepted` with `poll_url` (`GET /v1/rfp/jobs/{id}`, free) or accept an HTTPS `webhook_url`.
