-- ==========================================
-- MAGNETAR ERP
-- PARTY ENGINE V1
-- ==========================================

CREATE TABLE party_types (
    party_type_id SERIAL PRIMARY KEY,

    type_name VARCHAR(100) UNIQUE NOT NULL,

    description TEXT
);

CREATE TABLE parties (
    party_id SERIAL PRIMARY KEY,

    company_id INTEGER NOT NULL
        REFERENCES companies(company_id),

    party_code VARCHAR(50),

    party_name VARCHAR(255) NOT NULL,

    legal_name VARCHAR(255),

    party_status VARCHAR(30) DEFAULT 'ACTIVE',

    credit_limit NUMERIC(18,2) DEFAULT 0,

    payment_terms_days INTEGER DEFAULT 0,

    opening_balance NUMERIC(18,2) DEFAULT 0,

    balance_type VARCHAR(30),

    notes TEXT,

    created_by INTEGER
        REFERENCES users(user_id),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE party_type_mapping (
    mapping_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    party_type_id INTEGER
        REFERENCES party_types(party_type_id)
);

CREATE TABLE party_contacts (
    contact_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    contact_name VARCHAR(255),

    designation VARCHAR(255),

    department VARCHAR(255),

    mobile VARCHAR(20),

    whatsapp VARCHAR(20),

    email VARCHAR(255),

    birthday DATE,

    is_primary BOOLEAN DEFAULT FALSE,

    notes TEXT
);

CREATE TABLE party_addresses (
    address_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    address_type VARCHAR(50),

    address_line1 TEXT,

    address_line2 TEXT,

    city VARCHAR(100),

    district VARCHAR(100),

    state VARCHAR(100),

    country VARCHAR(100),

    pincode VARCHAR(20),

    latitude NUMERIC(10,7),

    longitude NUMERIC(10,7),

    is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE party_gst_profiles (
    gst_profile_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    gstin VARCHAR(20),

    state VARCHAR(100),

    state_code VARCHAR(10),

    registration_type VARCHAR(50),

    is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE party_bank_accounts (
    bank_account_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    bank_name VARCHAR(255),

    branch VARCHAR(255),

    account_holder VARCHAR(255),

    account_number VARCHAR(100),

    ifsc VARCHAR(50),

    upi_id VARCHAR(255),

    is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE communication_logs (
    communication_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    user_id INTEGER
        REFERENCES users(user_id),

    communication_type VARCHAR(50),

    subject VARCHAR(255),

    notes TEXT,

    communication_date TIMESTAMP,

    next_followup_date DATE
);

CREATE TABLE tasks (
    task_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    party_id INTEGER
        REFERENCES parties(party_id),

    assigned_to INTEGER
        REFERENCES users(user_id),

    title VARCHAR(255),

    description TEXT,

    priority VARCHAR(30),

    status VARCHAR(30),

    due_date DATE,

    completed_date DATE
);

CREATE TABLE ledgers (
    ledger_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    party_id INTEGER
        REFERENCES parties(party_id),

    transaction_type VARCHAR(100),

    transaction_id INTEGER,

    debit NUMERIC(18,2) DEFAULT 0,

    credit NUMERIC(18,2) DEFAULT 0,

    balance NUMERIC(18,2) DEFAULT 0,

    entry_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE party_tags (
    tag_id SERIAL PRIMARY KEY,

    tag_name VARCHAR(100) UNIQUE
);

CREATE TABLE party_tag_mapping (
    mapping_id SERIAL PRIMARY KEY,

    party_id INTEGER
        REFERENCES parties(party_id),

    tag_id INTEGER
        REFERENCES party_tags(tag_id)
);