# Cloudflare Operations ERP Blueprint (Sanitized)

> **Sanitized architectural showcase** of a lightweight internal Operations ERP ("Control Tower") built to replace fragile spreadsheets and paid SaaS tools for a B2B/B2C resale marketplace—running on Next.js, TypeScript, and Cloudflare D1.

## Why Build a Custom Lightweight ERP?

Growing operations often outgrow spreadsheets (broken formulas, exposed cost prices, slow loading on thousands of rows) while enterprise ERPs are bloated and expensive. This blueprint shows how a lean team can run end-to-end operations on Cloudflare D1 with sub-second response times and near-zero infrastructure cost.

## Core Operational Flow

```mermaid
flowchart LR
    A["Search & Filter Inventory (Category, Size LxWxH)"] --> B["1-Tap Mobile WhatsApp Pitch (4 Photos + Specs)"]
    B --> C["Quote Generation"]
    C --> D["Invoice & Payment Tracking"]
    D --> E["Delivery Handover (BAST)"]
    E --> F["14-Day Warranty Tracker"]
    D --> G["Real-Time SOLD Sync to Storefront (D1)"]
```

## Key Architectural Highlights

1. **Server-Side RBAC (`18` Permissions):** Cost prices, supplier identities, and executive financials are filtered strictly on the server—never shipped to unauthorized clients. Role updates propagate within ~1 minute without forcing logouts.
2. **4-in-1 Document Lifecycle:** Unified workflow from Quotation → Invoice → Delivery Handover → 14-day Warranty with revision tracking and immutable locked records.
3. **Mobile-First Field Sales Tool:** Designed for phone/tablet sales—filter units by physical dimensions (`L × W × H`) and send 4 watermarked photos + clean formatted specs straight to WhatsApp in 1 tap.
4. **Zero-Redeploy Storefront Sync:** Marking a unit `SOLD` updates Cloudflare D1 immediately so buyers never inquire about unavailable stock.

## Repository Contents

- [`examples/rbac-middleware.ts`](examples/rbac-middleware.ts) — Server-side default-deny RBAC helper & response sanitizer (TypeScript / Cloudflare Workers)
- [`examples/whatsapp-pitch.ts`](examples/whatsapp-pitch.ts) — 1-tap mobile WhatsApp pitch message & share-link formatter
- [`schema/d1_erp_blueprint.sql`](schema/d1_erp_blueprint.sql) — Sanitized Cloudflare D1 schema for sales documents, fulfillment, warranties, and RBAC
- [`rbac/permissions_matrix.json`](rbac/permissions_matrix.json) — Example role-permission matrix separating Admin, Sales, Finance, and Investor views

---

*Note: All real customer data, partner details, pricing formulas, and financial records are excluded from this public blueprint.*
