-- ==========================================
-- MAGNETAR ERP
-- ITEMS + INVENTORY ENGINE V1
-- ==========================================

CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    parent_category_id INTEGER
        REFERENCES categories(category_id),

    category_code VARCHAR(50),

    category_name VARCHAR(255) NOT NULL,

    description TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE brands (
    brand_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    brand_code VARCHAR(50),

    brand_name VARCHAR(255) NOT NULL,

    description TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE'
);

CREATE TABLE units (
    unit_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    unit_name VARCHAR(100),

    unit_short_name VARCHAR(20),

    decimal_allowed BOOLEAN DEFAULT FALSE
);

CREATE TABLE hsn_master (
    hsn_id SERIAL PRIMARY KEY,

    hsn_code VARCHAR(20) UNIQUE,

    description TEXT,

    default_gst_rate NUMERIC(5,2),

    effective_from DATE,

    effective_to DATE
);

CREATE TABLE sac_master (
    sac_id SERIAL PRIMARY KEY,

    sac_code VARCHAR(20) UNIQUE,

    description TEXT,

    default_gst_rate NUMERIC(5,2),

    effective_from DATE,

    effective_to DATE
);

CREATE TABLE items (
    item_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    item_code VARCHAR(100),

    sku VARCHAR(100),

    item_type VARCHAR(20)
    DEFAULT 'GOODS',

    tax_category VARCHAR(30)
    DEFAULT 'GST',

    lifecycle_status VARCHAR(30)
    DEFAULT 'ACTIVE',

    item_name VARCHAR(255) NOT NULL,

    category_id INTEGER
        REFERENCES categories(category_id),

    brand_id INTEGER
        REFERENCES brands(brand_id),

    unit_id INTEGER
        REFERENCES units(unit_id),

    hsn_id INTEGER
        REFERENCES hsn_master(hsn_id),

    barcode VARCHAR(255),

    weight NUMERIC(12,3),

    minimum_stock NUMERIC(18,3) DEFAULT 0,

    reorder_level NUMERIC(18,3) DEFAULT 0,

    inventory_enabled BOOLEAN DEFAULT TRUE,

    gst_rate_override NUMERIC(5,2),

    description TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE services (
    service_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    service_code VARCHAR(100),

    service_name VARCHAR(255),

    sac_id INTEGER
        REFERENCES sac_master(sac_id),

    default_gst_rate NUMERIC(5,2),

    description TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE'
);

CREATE TABLE price_lists (
    price_list_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    price_list_name VARCHAR(255),

    description TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE'
);

CREATE TABLE item_prices (
    price_id SERIAL PRIMARY KEY,

    item_id INTEGER
        REFERENCES items(item_id),

    price_list_id INTEGER
        REFERENCES price_lists(price_list_id),

    cost_price NUMERIC(18,2),

    selling_price NUMERIC(18,2),

    mrp NUMERIC(18,2),

    effective_from DATE,

    effective_to DATE
);

CREATE TABLE customer_specific_pricing (
    customer_price_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    item_id INTEGER
        REFERENCES items(item_id),

    selling_price NUMERIC(18,2),

    effective_from DATE,

    effective_to DATE
);

CREATE TABLE warehouses (
    warehouse_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    warehouse_code VARCHAR(50),

    warehouse_name VARCHAR(255),

    address TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE'
);

CREATE TABLE stock_movement_types (
    movement_type_id SERIAL PRIMARY KEY,

    movement_name VARCHAR(100) UNIQUE
);

CREATE TABLE stock_ledger (
    stock_ledger_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id),

    item_id INTEGER
        REFERENCES items(item_id),

    movement_type_id INTEGER
        REFERENCES stock_movement_types(movement_type_id),

    reference_type VARCHAR(100),

    reference_id INTEGER,

    qty_in NUMERIC(18,3) DEFAULT 0,

    qty_out NUMERIC(18,3) DEFAULT 0,

    balance_after NUMERIC(18,3),

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE opening_stock (
    opening_stock_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id),

    item_id INTEGER
        REFERENCES items(item_id),

    opening_qty NUMERIC(18,3),

    effective_date DATE
);

CREATE TABLE stock_transfers (
    transfer_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    from_warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id),

    to_warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id),

    transfer_date DATE,

    status VARCHAR(30)
);

CREATE TABLE stock_transfer_items (
    transfer_item_id SERIAL PRIMARY KEY,

    transfer_id INTEGER
        REFERENCES stock_transfers(transfer_id),

    item_id INTEGER
        REFERENCES items(item_id),

    qty NUMERIC(18,3)
);

CREATE TABLE inventory_alerts (
    alert_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    item_id INTEGER
        REFERENCES items(item_id),

    warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id),

    alert_type VARCHAR(100),

    message TEXT,

    status VARCHAR(30),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- GLOBAL SEARCH ENGINE

CREATE TABLE search_index (
    search_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    entity_type VARCHAR(100),

    entity_id INTEGER,

    search_text TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- FUTURE READY

-- Batch Tracking
-- Serial Number Tracking
-- Manufacturing
-- BOM
-- Expiry Tracking

-- UNIFIED MEDIA ENGINE
CREATE TABLE item_media (
    media_id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(company_id),
    item_id INTEGER REFERENCES items(item_id),
    media_type VARCHAR(50) DEFAULT 'IMAGE', -- 'IMAGE', 'PDF', 'VIDEO', 'DOCUMENT'
    url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);