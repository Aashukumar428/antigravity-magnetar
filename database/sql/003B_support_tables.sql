-- ==========================================
-- MAGNETAR ERP
-- SUPPORT TABLES V1
-- ==========================================

CREATE TABLE company_bank_accounts (
    company_bank_account_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    bank_name VARCHAR(255),

    branch VARCHAR(255),

    account_holder VARCHAR(255),

    account_number VARCHAR(100),

    ifsc VARCHAR(50),

    upi_id VARCHAR(255),

    is_default BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transporters (
    transporter_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    transporter_code VARCHAR(50),

    transporter_name VARCHAR(255) NOT NULL,

    gstin VARCHAR(20),

    mobile VARCHAR(20),

    email VARCHAR(255),

    contact_person VARCHAR(255),

    address TEXT,

    status VARCHAR(30) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE document_types (
    document_type_id SERIAL PRIMARY KEY,

    document_type_name VARCHAR(100) UNIQUE
);

CREATE TABLE document_versions (
    version_id SERIAL PRIMARY KEY,

    file_id INTEGER
        REFERENCES file_storage(file_id),

    version_number INTEGER,

    version_note TEXT,

    created_by INTEGER
        REFERENCES users(user_id),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);