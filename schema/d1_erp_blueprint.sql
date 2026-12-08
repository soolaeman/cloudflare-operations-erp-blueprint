-- Sanitized Internal Operations ERP Schema (Cloudflare D1 / SQLite)
-- Covers: Quotes -> Invoices -> Delivery Handover -> Warranty + Server-Side RBAC

CREATE TABLE IF NOT EXISTS app_roles (
    role_code TEXT PRIMARY KEY,           -- ADMIN | SALES | FINANCE | INVESTOR
    display_name TEXT NOT NULL,
    permissions_json TEXT NOT NULL,       -- JSON array of granted permission keys
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sales_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    doc_number TEXT NOT NULL UNIQUE,
    doc_type TEXT NOT NULL,               -- QUOTATION | INVOICE
    status TEXT NOT NULL,                 -- DRAFT | GENERATED | PAID | VOID
    total_amount INTEGER NOT NULL DEFAULT 0,
    paid_amount INTEGER NOT NULL DEFAULT 0,
    revision INTEGER NOT NULL DEFAULT 1,
    locked_at TEXT,
    created_by_role TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sales_fulfillment (
    document_id INTEGER PRIMARY KEY,
    handover_number TEXT,
    ship_method TEXT,                     -- INTERNAL_FLEET | THIRD_PARTY | PICKUP
    shipped_at TEXT,
    received_at TEXT,
    warranty_until TEXT,                  -- +14 days from received_at
    updated_at TEXT NOT NULL,
    FOREIGN KEY (document_id) REFERENCES sales_documents(id)
);

CREATE TABLE IF NOT EXISTS cashflow_ledger (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_date TEXT NOT NULL,
    flow_type TEXT NOT NULL,              -- INFLOW | OUTFLOW
    category TEXT NOT NULL,
    bucket TEXT NOT NULL,                 -- OPERATIONS | REVENUE | RESERVE
    amount INTEGER NOT NULL,
    reference_no TEXT,
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_docs_status ON sales_documents(doc_type, status);
CREATE INDEX IF NOT EXISTS idx_ledger_date ON cashflow_ledger(entry_date, flow_type);
