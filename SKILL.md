---
name: basho-canada-public-intel
description: Query 3.7M+ Canadian public, procurement, corporate ownership, compliance (30 checks), workforce (TFWP), 5-province grants, logistics/vessels, mines & critical minerals (896), contaminated sites (40.4K FED/QC/ON), DFRP real property & PSPC surplus, Tri-Agency R&D (54K), energy/CER, DFO (snapshot through Jun 2023), ESG/emissions (9.6K GHG + 124K NPRI), ON large buildings/OHS/spills, S-211, FED/AB/BC/ON/QC major projects (4,611), health-product/cannabis/clinical-trial/recall, macro, 13-city permit, and grid records from Bashō (api.basho.ca) via x402 USDC on Base Mainnet (eip155:8453) or Bearer keys using 12 MCP tools or 55 paid REST endpoints.
homepage: https://basho.ca
api_base: https://api.basho.ca
mcp_endpoint: https://api.basho.ca/mcp
x402_discovery: https://api.basho.ca/.well-known/x402
---

# Bashō Canadian Public & Procurement Intelligence — Agent Skill

Use Bashō whenever a user or autonomous workflow needs **verified, structured Canadian public-sector data** across federal, provincial, and municipal registries:

- **Public procurement, pricing & macro intelligence:** Active tenders (3,882 across 7 portals), 1,035,857 awarded contracts, 130,603 Quebec SEAO bid spreads & cost overruns enriched with 39,638 StatCan BCPI construction inflation & CMHC housing starts rows, 37,746 federal incumbents, 9,056 active standing offers (PSPC SOSA + 1,841 Ontario Enterprise VOR), 1,909 pre-computed bilingual Go/No-Go tender briefs, 3,307 council capital signals, and 3,872 AI-extracted ATI/IAAC/council procurement signals.
- **Canadian vendor due diligence, KYB & compliance:** 263,785 resolved Canadian entities (`NEQ` / `BN9` / `corp_number`), CBCA directors & Individuals with Significant Control (ISCs), SEMA/OFAC/UN sanctions, FINTRAC MSB registry & 93 FINTRAC AML monetary penalties (AMPs), 10 CNSC nuclear safety AMPs, 1,341 OSFI federally regulated financial institutions & pension plans, 487 Quebec AMF regulated institutions, 15,550 Quebec Bill 96 / OQLF francisation certified enterprises (+ 24 non-compliant hard FAIL), 13,214 Public Safety Canada S-211 Forced Labour Act filings (2024–2026), 2,565 Competition Bureau M&A merger reviews (2015–2026), 85,529 CRA T3010 charity financial filings (by `BN9`/`BN15`), 47,534 ISED Spectrum TAFL RF licences (aggregated from 899K rows), 30,590 CIPO corporate patent portfolios (PT_main/PT_party through Oct 2024 + 51 weekly grants through Nov 18, 2025; CSVs frozen upstream), 47,823 Health Canada marketed DPD drugs (13,421) & active MDALL medical device licences (34,402), 9,885 Health Canada clinical trials (43.4% linked), 34,571 Canada Recalls/Safety Alerts, 10,762 Transport Canada VRDB vehicle/equipment recalls (>=2020), 54,900 RBQ licences, 60,866 `contractor_risk` rows (54.0% linked across 29 sources / 30 compliance checks), 269 CITT/AMP rulings, OrgBook BC v4, phoenix-risk links, and procurement anomalies.
- **Regulatory, ESG/emissions, infrastructure & energy feeds:** Federal/QC/ON AI Register (1,153), Access to Information (ATI) summaries (4,169), IAAC environmental assessments (6,600), Major Projects (4,611: FED/AB/BC/ON/QC, 18.7% linked), mines & critical minerals (896, 25.4% linked), ECCC + ON GHG facility emissions (9,172: FED 9,168 + ON O. Reg. 390/18 4 unique, 48.1% linked), full ECCC NPRI facility pollutant releases (124,065 rows across all 8,840 Canadian facilities >=2023), Ontario ECR 2025 (1,683), Ontario MECP Environmental Spills (21,223 rows, 2023–2025), federal grants (5,000, >=\$100K CAD), provincial grants (59,602 across 6 provinces, 25.6% linked), CFIA AMPs (384), CER pipeline incidents (2,043) & energy intel (9,481), 33,467 raw municipal building permits (13 cities; Laval thru Mar 2026) + 969 scored permits (6 cities), 109,467 lobbying disclosures (Federal OCL, Quebec CLQ, BC ORL & City of Toronto), and hourly Hydro-Québec / IESO Ontario grid telemetry.

---

## 1. Free Pre-Flight Discovery (Call These First — \$0.00)

Before spending USDC or credits, inspect live row counts, schemas, and sample payloads for free:

| Endpoint | Purpose |
|---|---|
| `GET https://api.basho.ca/.well-known/x402` | Machine-readable x402 v2 route manifest (74 concrete paid routes; 75 total incl. `/v1/entities/{id}/history`), Base USDC asset, facilitator & MCP metadata |
| `GET https://api.basho.ca/v1/catalog` | Live row counts, cities, portals, date ranges & query parameter lists |
| `GET https://api.basho.ca/v1/sample/{resource}` | Free live sample JSON (`tenders`, `tender_brief`, `permits`, `signals`, `contracts`, `extracted_signals`, `osfi_entities`, `eccc_ghgrp`, `eccc_npri`, `ontario_ecr`, `macro_construction`, `hc_products`, `hc_cannabis`, `hc_recalls`, `tc_recalls`, `mergers`, `charity_financials`, `spectrum`, `cipo_patents`, `s211`, `major_projects`, `ontario_spills`, `cer_energy`, `dfo`, `ontario_buildings`, `ontario_ohs`, `tfwp_lmias`, `provincial_grants`, `tc_logistics`, `nrcan_mines`, `contaminated_sites`, `federal_property`, `nserc_rd`, `oqlf`, `financial_regulators`, `consumer_protection`, `water_licences`, `clinical_trials`, `alcohol_permits`, `labor_agreements`, `entity`, `radar`, `compliance`, `kyb_discrepancy`, `grid_hq`, `grid_ieso`, `mcp`, etc.) |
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
| `audit_canadian_entity` | \$1.00 | Full Canadian vendor due diligence: entity brief, `contractor_risk` (60,866 rows, 54.0% linked across 29 sources / 35 compliance checks incl. DB2 MAPAQ, HC Recalls, OSB CCAA, Competition Tribunal & CITT + RBQ/AMP/OSIC/REQ/Insolvency/CNESST/OQLF s. 152/QC MELCCFP/CER/ON PCC/Env/ECR/OINP/OHS/ESDC TFWP/HC/CFIA/AB Env/OrgBook BC v4), FINTRAC MSB & 93 AML AMPs, 1,341 OSFI & 487 QC AMF entities, CBCA directors & ISCs, sanctions, TFWP LMIAs (157,385; 14.9% linked), 6-province grants (59,602; 25.6% linked), TC logistics (40,095; 2,827 linked), HC cannabis (913) & clinical trials (9,885; 43.4% linked), mines & critical minerals (896; 25.4% linked), contaminated sites (40,432), AB/ON water (11,347; 19.0% linked), QC/BC alcohol (31,003; 68.3% linked), QC CBAs (8,484; 40.4% linked), Tri-Agency R&D (54,036; 34.0% linked), ECCC+ON GHG (9,172; 48.1% linked) & full NPRI, HC DPD/MDALL & recalls, TC recalls, phoenix links, anomalies, lobbying, grants & incumbents |
| `kyb_discrepancy_check` | \$1.00 | Diff declared owners & directors against federal CBCA ISCs/directors, sanctions, FINTRAC MSB & 93 AML AMPs, 1,341 OSFI & 487 QC AMF regulated entities & phoenix-risk links with a SHA-256 timestamped audit artifact |
| `score_tender_opportunity` | \$0.75 | Compute a 0–100 Bid/No-Bid score joining pre-computed tender brief, incumbent share, bid-spread benchmarks, buyer cost overruns & lobby-to-award signals |
| `get_tender_brief` | \$0.50 | Fetch pre-computed EN/FR Go/No-Go tender brief by `reference_number` (check `has_brief=1` first via `search_procurement(kind="tenders")`) |
| `map_entity_network` | \$0.50 | Traverse corporate ownership graph: CBCA directors, ISCs, phoenix-risk links, shared-address clusters & contract-splitting clusters |
| `detect_anomalies` | \$0.50 | Detect contract splitting, repeat tight-spread winners, lobby-to-award latency, shared-address risk & Quebec SEAO cost overruns |
| `lookup_entity` | \$0.25 | Fast Canadian company dossier across 263,785 entities, contract awards, permits, council signals, risk registries & 109,467 lobbying disclosures |
| `pre_tender_radar` | \$0.25 | Correlate active lobbying (Federal, QC, BC & Toronto), municipal council signals, AI-extracted federal ATI/IAAC signals, expiring PSPC SOSA & Ontario VOR standing offers & open tenders |
| `analyze_bid_spreads` | \$0.25 | Query 130,603 historical Quebec SEAO OCDS bid spreads, bidder counts & UNSPSC pricing benchmarks enriched with StatCan BCPI inflation & CMHC housing starts |
| `lookup_incumbents` | \$0.15 | Look up 37,746 federal CanadaBuys incumbents (with expiry dates) & 9,056 active standing offers (PSPC SOSA + 1,841 Ontario Enterprise VOR) |
| `search_federal_signals` | \$0.10 | Search 40 sources: `ai_register` (1,153) \| `ati` (4,169) \| `iaac` (6,600) \| `grants` (5,000) \| `cfia_amps` (384) \| `cer_incidents` (2,043) \| `cer_energy` (9,481) \| `dfo` (992; snapshot through Jun 2023) \| `extracted_signals` (3,872) \| `ghgrp` (9,172: FED+ON 390/18 unique; 48.1% linked) \| `npri` (124,065) \| `ontario_ecr` (1,683) \| `ontario_buildings` (8,482) \| `ontario_ohs` (33,051; 15.8% linked) \| `macro_construction` (39,638) \| `hc_products` (47,823) \| `hc_recalls` (34,571) \| `tc_recalls` (10,762) \| `mergers` (2,565) \| `charity_financials` (85,529) \| `spectrum` (47,534) \| `cipo_patents` (30,590; thru Nov 2025) \| `s211` (13,214) \| `major_projects` (4,611: FED/AB/BC/ON/QC; 18.7% linked) \| `ontario_spills` (21,223) \| `tfwp_lmias` (157,385; 14.9% linked) \| `provincial_grants` (59,602 AB/QC/BC/ON/NS; 28.1% linked) \| `tc_logistics` (40,095; 2,827 linked) \| `hc_cannabis` (913) \| `nrcan_mines` (896; 25.4% linked) \| `contaminated_sites` (40,432 FED/QC/ON) \| `federal_property` (20,028) \| `nserc_rd` (Tri-Agency 54,036; 34.0% linked) \| `oqlf` (15,550) \| `financial_regulators` (1,341 OSFI+487 QC AMF) \| `consumer_protection` (9,434 QC+346 ON+26 NS+26,264 trends) \| `water_licences` (11,347 AB+ON; 19.0% linked) \| `clinical_trials` (9,885; 43.4% linked) \| `alcohol_permits` (31,003 QC+BC; 68.3% linked) \| `labor_agreements` (8,484; 40.4% linked) |
| `search_procurement` | \$0.10 | Search `kind` enum: `tenders` (3,882) \| `contracts` (1,035,857) \| `permits` (969 scored) \| `city_permits` (33,467 across 13 cities) \| `council_signals` (3,307) \| `rulings` (269) \| `lobbying` (109,467) |

---

## 4. Paid REST Endpoints (55 Routes)

| Method & Path | Price | Notes |
|---|---:|---|
| `GET /v1/contracts` | \$0.05 | 1,035,857 Federal, Quebec SEAO & municipal contract awards (`city`, `supplier`, `min_amount`, `q`) |
| `GET /v1/tenders` | \$0.05 | 3,882 active tenders across 7 portals (`source`, `category`, `q`; returns `has_brief`) |
| `GET /v1/grid/hq` | \$0.05 | **REST-only** — Hydro-Québec hourly demand, generation mix & imports/exports (`from`, `limit`) |
| `GET /v1/grid/ieso` | \$0.05 | **REST-only** — IESO Ontario hourly demand & generator output by fuel type (`from`, `fuel`, `limit`) |
| `GET /v1/permits` | \$0.10 | 969 scored commercial & multi-unit permits (`\$250K+`) across 6 cities (`city`, `min_score`, `min_cost`, `trade`, `q`) |
| `GET /v1/signals` | \$0.10 | 3,307 council agendas, SQI Grands Projets (>\$20M) & Infrastructure Canada pipelines (>=\$1M) |
| `GET /v1/lobbying` | \$0.10 | 109,467 Federal OCL, Quebec CLQ (NEQ-linked), BC ORL & City of Toronto lobbying records |
| `GET /v1/ai-register` | \$0.10 | 1,153 public-sector AI systems (FED 412 + QC 738 + ON 3; `jurisdiction`, `org`, `status`, `q`) |
| `GET /v1/ati` | \$0.10 | 4,169 completed Federal Access to Information summaries (`org`, `year`, `q`, `lang`) |
| `GET /v1/iaac` | \$0.10 | 6,600 Federal IAAC impact assessment projects (`proponent`, `province`, `status`, `q`) |
| `GET /v1/grants` | \$0.10 | 5,000 federal grants & contributions >=\$100K CAD (`recipient`, `bn`, `province`, `org`, `min_value`) |
| `GET /v1/cfia-amps` | \$0.10 | 384 CFIA Administrative Monetary Penalties enforcement notices |
| `GET /v1/cer-incidents` | \$0.10 | 2,043 Canada Energy Regulator pipeline incidents (`company`, `province`, `substance`, `year`) |
| `GET /v1/city-permits` | \$0.10 | 33,467 raw municipal building permits (13 cities; Laval thru Mar 2026) |
| `GET /v1/extracted-signals` | \$0.10 | 3,872 AI-extracted bilingual pre-RFP signals (`source_type=ati\|iaac\|council`, `min_score`, `since`, `lang`) |
| `GET /v1/emissions` | \$0.10 | 9,172 GHG filings (FED GHGRP 9,168 + ON O. Reg. 390/18 4 unique; 48.1% linked), full NPRI (124,065 rows across 8,840 facilities, `>=2023`) & Ontario ECR 2025 exceedances (1,683) (`dataset=ghgrp\|npri\|ontario_ecr`) |
| `GET /v1/recalls` | \$0.10 | 45,333 recalls: 34,571 Canada Recalls & Safety Alerts (`hc`) + 10,762 Transport Canada VRDB (`tc`, `>=2020`) |
| `GET /v1/health-products` | \$0.10 | 48,736 Health Canada marketed DPD drugs (13,421), active MDALL medical device licences (34,402) & licensed cannabis producers (913; `registry=dpd\|mdall\|cannabis`) |
| `GET /v1/ip` | \$0.10 | 30,590 CIPO corporate patent portfolios (through Oct 2024 + 51 weekly grants through Nov 18, 2025; CSVs frozen upstream) |
| `GET /v1/spectrum` | \$0.10 | 47,534 ISED SMS TAFL aggregated RF licence profiles (899K+ raw stations) |
| `GET /v1/mergers` | \$0.10 | 2,565 Competition Bureau Merger Register M&A reviews (`2015–2026`) |
| `GET /v1/charities` | \$0.10 | 85,529 CRA T3010 charity financial summaries (`BN9`/`BN15`) |
| `GET /v1/s211` | \$0.10 | 13,214 Public Safety Canada S-211 Forced Labour Act filings (`2024–2026`) |
| `GET /v1/major-projects` | \$0.10 | 4,611 active capital projects (ON Builds 1,854 + AB 936 + QC \$20M+ 648 + BC 626 + NRCan MPI 318 + ON REA 199 + NRCan MPO 30; 18.7% linked) |
| `GET /v1/ontario-spills` | \$0.10 | 21,223 Ontario MECP environmental occurrences & spills (`2023–2025`) |
| `GET /v1/energy-intel` | \$0.10 | 9,481 CER pipeline O&M activities, financials & abandonment funding assurance |
| `GET /v1/dfo` | \$0.10 | 992 DFO Fisheries Act Registry authorizations (snapshot through Jun 2023) |
| `GET /v1/large-buildings` | \$0.10 | 8,482 Ontario large buildings (`>50K sq ft`) 2025 energy/water/GHG benchmarks |
| `GET /v1/ohs-workplaces` | \$0.10 | 33,051 Ontario 2025 named workplace OHS profiles (15.8% linked) |
| `GET /v1/lmia` | \$0.10 | 157,385 ESDC TFWP Positive LMIA employers (`2024Q1–2026Q2`, 14.9% linked) |
| `GET /v1/provincial-grants` | \$0.10 | 59,602 grants across 5 provinces: AB 31,244, QC 6,099, BC 3,032, ON 884, NS 600 (28.1% linked) |
| `GET /v1/logistics` | \$0.10 | 40,095 TC records: Air Cargo Security (12,428; 2,537 linked), CADORS >=2020 operators (1,348; 290 linked) & Large Vessels (26,287; specs only, no owner column) |
| `GET /v1/mines` | \$0.10 | 896 mines & critical-mineral sites: NRCan 900A/Top 100 (641) + NRCan Critical Minerals (172 unique) + QC SIGEOM (83) (25.4% linked) |
| `GET /v1/contaminated-sites` | \$0.10 | 40,432 contaminated sites & approved landfills: FED FCSI (24,433) + QC GTC/VMTL (13,541) + ON Landfills (2,458; 548 linked) |
| `GET /v1/federal-property` | \$0.10 | 20,028 DFRP federal real property & PSPC surplus properties for sale |
| `GET /v1/rd-grants` | \$0.10 | 54,036 Tri-Agency R&D partners & awards (`NSERC` 23,448 + `SSHRC` 21,043 + `CIHR` 9,574; 34.0% linked) |
| `GET /v1/oqlf` | \$0.10 | 15,550 Quebec Bill 96 / OQLF francisation certified enterprises (`neq`, `since`, `q`; 24 NC hard FAIL) |
| `GET /v1/financial-regulators` | \$0.10 | Unified Federal OSFI (1,341) + Quebec AMF (487) regulated institutions & annual financials (`regulator`, `sector`, `province`, `q`) |
| `GET /v1/consumer-protection` | \$0.10 | 36,070 records: 9,434 QC OPC, 346 ON Select & 26 NS Payday Lenders (1,837 linked) + 26,264 unverified QC trends (`jurisdiction=QC\|ON\|NS`) |
| `GET /v1/water-licences` | \$0.10 | 11,347 water allocations (AB Water Act 8,695 + ON PTTW 2,652; 19.0% linked) |
| `GET /v1/clinical-trials` | \$0.10 | 9,885 Health Canada Clinical Trials Database (CTD) protocols, sponsors & drugs (43.4% linked) |
| `GET /v1/alcohol-permits` | \$0.10 | 31,003 active alcohol permits (QC RACJ 20,448 + BC LCRB 10,555; 68.3% linked) |
| `GET /v1/labor-agreements` | \$0.10 | 8,484 Quebec active collective bargaining agreements (union, employees, expiry, NAICS; 40.4% linked) |
| `GET /v1/federal-signals` | \$0.10 | Unified REST wrapper across all 40 federal/provincial signal datasets (mirrors `search_federal_signals`) |
| `GET /v1/rulings` | \$0.15 | 269 bilingual CITT & Quebec AMP procurement rulings (`jurisdiction`, `tribunal`, `topic`, `q`, `lang`) |
| `GET /v1/incumbents` | \$0.15 | 37,746 federal incumbent awards plus 9,056 PSPC SOSA & Ontario Enterprise VOR standing offers (`q`, `supplier`, `buyer`, `region`, `expiring_within_days`) |
| `GET /v1/entity` | \$0.25 | Cross-referenced contractor dossier across 263,785 entities (`name` required, optional `neq`) |
| `GET /v1/radar` | \$0.25 | Cross-dataset pre-tender radar (`q`, `region`, `institution`, `days`, `limit`) |
| `GET /v1/pricing/spread` | \$0.25 | 130,603 Quebec SEAO bid-spread benchmarks enriched with StatCan BCPI inflation & CMHC housing starts (`unspsc`, `buyer`, `city`, `min_bidders`, `q`) |
| `GET /v1/tenders/{ref}/brief` | \$0.50 | 1,909 pre-computed EN/FR Go/No-Go tender briefs (`lang=en\|fr`; returns 404 without charging if uncached) |
| `GET /v1/enforcement` | \$0.05 | Regulatory enforcement actions & convictions (2,782 QC MAPAQ convictions) |
| `GET /v1/safety-recalls` | \$0.05 | Health Canada recalls & safety alerts (`>=2020`, 11,356 rows incl. 3,386 TC vehicle recalls) |
| `GET /v1/health-registry` | \$0.05 | 9,039 StatCan ODHF facilities, 5,254 HC DPD & 3,308 MDALL active companies |
| `GET /v1/tribunals` | \$0.05 | 8,306 commercial-safe Canadian tribunal & court decisions (CITT, CT, OHSTC, CIRB, FC, FCA, TCC) |
| `GET /v1/insolvency` | \$0.05 | 2,018 corporate insolvency filings (OSB CCAA 2009-present + OSB BIA holdings) |
| `GET /v1/trade-remedies` | \$0.05 | 66 CBSA SIMA anti-dumping & countervailing tariff measures in force |
| `GET /v1/npri` | \$0.05 | 14,827 ECCC NPRI facility-year pollutant releases (`[2025, 2024]`; 36.9% linked) |
| `GET /v1/env-assessments` | \$0.05 | 15,000 federal IAAC environmental impact assessments & screenings |
| `GET /v1/transport-registry` | \$0.05 | 35,202 Transport Canada ACS members, commercial vessels & corporate civil aircraft (16.6% linked) |
| `GET /v1/telecom-innovation` | \$0.05 | 16,563 ISED SMS/TAFL licensees (per company+province) & NRC IRAP grants 2023–26 (43.9% linked) |
| `GET /v1/land-use` | \$0.05 | 2,125 Toronto rezoning & site-plan development applications (`>=2022`) |
| `GET /v1/housing-starts` | \$0.05 | 19,588 CMHC/StatCan monthly housing starts (SAAR & MA6, `>=2020`) |
| `GET /v1/entities/{id}/history` | \$0.05 | Longitudinal entity state-diff history (`rbq_licences`, `qc_req_entreprises`, `fed_corporations`, `tenders`, `insolvency`, `enforcement`) |
| `POST /v1/watchlists` | \$0.05 | Create/update entity watchlist with SSRF-validated HTTPS HMAC-SHA256 webhook alerts (free `GET`/`DELETE`) |
| `GET /v1/us-awards` | \$0.05 | 3,000 top USASpending.gov contracts awarded to Canadian recipients (`>=2022`; 82.2% linked) |
| `GET /v1/sec-filings` | \$0.05 | 9,464 SEC EDGAR filings for 202 verified Canadian cross-listed issuers (`40-F`, `20-F`, `6-K`; 38.2% linked) |
| `GET /v1/places` | \$0.05 | 33,117 Overture Maps Canadian commercial places (entity-linked + high-confidence B2B) |
| `GET /v1/parliament` | \$0.05 | 642 federal parliamentary proceedings (LEGISinfo bills, OpenParliament committees & speeches) |
| `GET /v1/tribunal-insights` | \$0.10 | AI-extracted structured legal & bid-protest intelligence from full-text A2AJ CITT & Competition Tribunal rulings (`>=2020`, compact summaries only) |
| `GET /v1/municipal-capex` | \$0.05 | Multi-year Canadian municipal capital plans & pre-RFP infrastructure pipeline (Montréal, Toronto, Vancouver, Edmonton) |
| `GET /v1/regulatory-dockets` | \$0.10 | AI-extracted BAPE Québec (2020–2026) environmental & energy regulatory docket intelligence (compact summaries only) |
| `GET /v1/major-infra` | \$0.10 | Net-new Crown corp & major public infrastructure pipeline (Infrastructure Ontario Nov 2026, BC Hydro 2026, Hydro-Québec 13 industrial grid zones Dec 2026; QC PQI is on `/v1/major-projects`) |
| `GET /v1/council-signals` | \$0.05 | Municipal council decisions & pre-RFP civic signals (>=2024; Montréal `CC-BY 4.0`, Toronto `OGL-Toronto`, Vancouver `OGL-Vancouver`, Calgary `OGL-Calgary`) |
| `GET /v1/energy-regulatory` | \$0.05 | Canada Energy Regulator (CER) pipeline incidents (>=2018), DPR contravention reports & major pipeline profiles (OGL-Canada) |
| `POST /v1/compliance/check` | \$1.00 | 35-check Canadian contractor compliance audit (30 DB1 checks + DB2 MAPAQ, HC Recalls, OSB CCAA, Competition Tribunal & CITT); hard FAIL reserved for debarment/ineligibility/bankruptcy/bans/OQLF s. 152 |
| `POST /v1/kyb/discrepancy-check` | \$1.00 | KYB & beneficial ownership discrepancy check (CBCA, sanctions, FINTRAC MSB & 93 AMPs, 1,341 OSFI & 487 QC AMF entities, phoenix links) with SHA-256 audit artifact |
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
5. **Handle transient `503` retries safely:** On temporary D1 overload (`7429`), the API returns `HTTP 503` with `Retry-After: 5` (zero x402 settlement, automatic Bearer credit refund). Sleep `Retry-After` seconds and retry with exponential backoff.

---

## 7. Open Data Attribution

Contains information licensed under the Open Government Licence – Canada (`OGL-Canada`), Open Government Licence – Ontario (`OGL-ON-1.0`), Open Government Licence – British Columbia (`OGL-BC`), Open Government Licence – Alberta (`OGLA`), Open Government Licence – Nova Scotia (`OGL-NS`), Open Government Licence – New Brunswick (`OGL-NB`), Statistics Canada Open Licence, Creative Commons Attribution 4.0 International (`CC-BY 4.0`, Données Québec & participating Quebec municipalities), and municipal open government licences across Toronto, Calgary, Vancouver, Ottawa, Winnipeg, Edmonton, Mississauga, Surrey, Victoria, Regina, Montréal, Laval, and Québec City.


<!-- Open Data Attribution -->
Additional attributions: Données Québec (CC-BY 4.0 — MAPAQ), A2AJ Canadian Case Law (MIT) & Reproduction of Federal Law Order (SI/97-5, unofficial), Overture Maps Foundation (CDLA-Permissive-2.0 / Apache-2.0), and OpenParliament.ca / House of Commons Speaker's Permission (LEGISinfo).
