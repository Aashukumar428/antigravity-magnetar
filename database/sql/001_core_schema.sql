-- ==========================================
-- MAGNETAR ERP
-- CORE SCHEMA V1
-- ==========================================

CREATE TABLE companies (
    company_id SERIAL PRIMARY KEY,

    company_name VARCHAR(255) NOT NULL,
    legal_name VARCHAR(255),

    gstin VARCHAR(20),
    pan VARCHAR(20),

    email VARCHAR(255),
    mobile VARCHAR(20),

    website VARCHAR(255),

    logo_url TEXT,

    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    pincode VARCHAR(20),

    financial_year_start DATE,

    status VARCHAR(20) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE roles (
    role_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    role_name VARCHAR(100) NOT NULL,

    description TEXT,

    status VARCHAR(20) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    role_id INTEGER REFERENCES roles(role_id),

    employee_code VARCHAR(50),

    full_name VARCHAR(255) NOT NULL,

    email VARCHAR(255) UNIQUE,

    mobile VARCHAR(20),

    username VARCHAR(100) UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    last_login TIMESTAMP,

    status VARCHAR(20) DEFAULT 'ACTIVE',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE permissions (
    permission_id SERIAL PRIMARY KEY,

    permission_key VARCHAR(100) UNIQUE NOT NULL,

    permission_name VARCHAR(255),

    module_name VARCHAR(100)
);

CREATE TABLE role_permissions (
    id SERIAL PRIMARY KEY,

    role_id INTEGER REFERENCES roles(role_id),

    permission_id INTEGER REFERENCES permissions(permission_id)
);

CREATE TABLE business_settings (
    setting_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    inventory_enabled BOOLEAN DEFAULT FALSE,

    negative_stock_allowed BOOLEAN DEFAULT TRUE,

    gst_enabled BOOLEAN DEFAULT TRUE,

    eway_enabled BOOLEAN DEFAULT TRUE,

    multi_warehouse_enabled BOOLEAN DEFAULT FALSE,

    default_currency VARCHAR(10) DEFAULT 'INR',

    default_country VARCHAR(100) DEFAULT 'India',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE activity_logs (
    log_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    user_id INTEGER REFERENCES users(user_id),

    module_name VARCHAR(100),

    record_type VARCHAR(100),

    record_id INTEGER,

    action VARCHAR(100),

    old_value_json JSONB,

    new_value_json JSONB,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
    notification_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    user_id INTEGER REFERENCES users(user_id),

    title VARCHAR(255),

    message TEXT,

    priority VARCHAR(20),

    status VARCHAR(20),

    due_date DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- FILE STORAGE ENGINE
-- ==========================================

CREATE TABLE file_storage (
    file_id SERIAL PRIMARY KEY,

    company_id INTEGER REFERENCES companies(company_id),

    file_name VARCHAR(500),

    file_type VARCHAR(100),

    storage_provider VARCHAR(50),

    storage_file_id TEXT,

    folder_id TEXT,

    linked_record_type VARCHAR(100),

    linked_record_id INTEGER,

    uploaded_by INTEGER REFERENCES users(user_id),

    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);