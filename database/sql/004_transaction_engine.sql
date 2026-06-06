-- ==========================================
-- MAGNETAR ERP
-- TRANSACTION ENGINE V1
-- ==========================================

CREATE TABLE transactions (
    transaction_id SERIAL PRIMARY KEY,

    company_id INTEGER
        REFERENCES companies(company_id),

    transaction_no VARCHAR(100) UNIQUE,

    transaction_type VARCHAR(100),

    party_id INTEGER
        REFERENCES parties(party_id),

    transaction_date DATE,

    status VARCHAR(50),

    reference_transaction_id INTEGER,

    remarks TEXT,

    created_by INTEGER
        REFERENCES users(user_id),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- QUOTATIONS

CREATE TABLE quotations (
    quotation_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    quotation_number VARCHAR(100) UNIQUE,

    party_id INTEGER
        REFERENCES parties(party_id),

    quotation_date DATE,

    valid_until DATE,

    price_list_id INTEGER
        REFERENCES price_lists(price_list_id),

    status VARCHAR(50),

    subtotal NUMERIC(18,2),

    discount NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    grand_total NUMERIC(18,2),

    approval_status VARCHAR(50),

    remarks TEXT
);

CREATE TABLE quotation_items (
    quotation_item_id SERIAL PRIMARY KEY,

    quotation_id INTEGER
        REFERENCES quotations(quotation_id),

    item_type VARCHAR(20),

    item_id INTEGER,

    description TEXT,

    qty NUMERIC(18,3),

    rate NUMERIC(18,2),

    discount NUMERIC(18,2),

    gst_rate NUMERIC(5,2),

    amount NUMERIC(18,2)
);

-- SALES ORDERS

CREATE TABLE sales_orders (
    sales_order_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    sales_order_number VARCHAR(100) UNIQUE,

    party_id INTEGER
        REFERENCES parties(party_id),

    order_source VARCHAR(100),

    order_date DATE,

    status VARCHAR(50),

    subtotal NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    grand_total NUMERIC(18,2),

    remarks TEXT
);

CREATE TABLE sales_order_items (
    sales_order_item_id SERIAL PRIMARY KEY,

    sales_order_id INTEGER
        REFERENCES sales_orders(sales_order_id),

    item_type VARCHAR(20),

    item_id INTEGER,

    qty NUMERIC(18,3),

    rate NUMERIC(18,2),

    discount NUMERIC(18,2),

    gst_rate NUMERIC(5,2),

    amount NUMERIC(18,2)
);

CREATE TABLE sales_order_links (
    link_id SERIAL PRIMARY KEY,

    sales_order_id INTEGER
        REFERENCES sales_orders(sales_order_id),

    quotation_id INTEGER
        REFERENCES quotations(quotation_id)
);

-- INVOICES

CREATE TABLE invoices (
    invoice_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    invoice_number VARCHAR(100) UNIQUE,

    party_id INTEGER
        REFERENCES parties(party_id),

    invoice_date DATE,

    billing_address_id INTEGER
        REFERENCES party_addresses(address_id),

    shipping_address_id INTEGER
        REFERENCES party_addresses(address_id),

    gst_profile_id INTEGER
        REFERENCES party_gst_profiles(gst_profile_id),

    status VARCHAR(50),

    subtotal NUMERIC(18,2),

    discount NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    tds_amount NUMERIC(18,2),

    grand_total NUMERIC(18,2),

    balance_due NUMERIC(18,2),

    round_off NUMERIC(18,2) DEFAULT 0,

    amount_in_words TEXT,

    gst_mode VARCHAR(50),

    gst_display_mode VARCHAR(50),

    customer_name_snapshot TEXT,

    customer_legal_name_snapshot TEXT,

    customer_address_snapshot TEXT,

    customer_city_snapshot TEXT,

    customer_state_snapshot TEXT,

    customer_state_code_snapshot VARCHAR(10),

    customer_pincode_snapshot VARCHAR(20),

    customer_gstin_snapshot VARCHAR(30),

    customer_contact_snapshot TEXT,

    customer_mobile_snapshot VARCHAR(30),

    customer_email_snapshot TEXT
);

CREATE TABLE invoice_items (
    invoice_item_id SERIAL PRIMARY KEY,

    invoice_id INTEGER
        REFERENCES invoices(invoice_id),

    item_type VARCHAR(20),

    item_id INTEGER,

    qty NUMERIC(18,3),

    rate NUMERIC(18,2),

    discount NUMERIC(18,2),

    gst_rate NUMERIC(5,2),

    amount NUMERIC(18,2),

    taxable_amount NUMERIC(18,2),

    cgst_rate NUMERIC(5,2),

    sgst_rate NUMERIC(5,2),

    igst_rate NUMERIC(5,2),

    cgst_amount NUMERIC(18,2),

    sgst_amount NUMERIC(18,2),

    igst_amount NUMERIC(18,2),

    is_gst_inclusive BOOLEAN DEFAULT false,

    item_name_snapshot TEXT,

    hsn_code_snapshot VARCHAR(50),

    unit_snapshot VARCHAR(50),

    mrp_snapshot NUMERIC(18,2)
);

CREATE TABLE invoice_links (
    link_id SERIAL PRIMARY KEY,

    invoice_id INTEGER
        REFERENCES invoices(invoice_id),

    sales_order_id INTEGER
        REFERENCES sales_orders(sales_order_id)
);

-- PAYMENTS

CREATE TABLE payments (
    payment_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    party_id INTEGER
        REFERENCES parties(party_id),

    payment_date DATE,

    payment_mode VARCHAR(50),

    company_bank_account_id INTEGER
        REFERENCES company_bank_accounts(company_bank_account_id),

    amount_received NUMERIC(18,2),

    tds_amount NUMERIC(18,2),

    reference_number VARCHAR(255),

    remarks TEXT
);

CREATE TABLE payment_allocations (
    allocation_id SERIAL PRIMARY KEY,

    payment_id INTEGER
        REFERENCES payments(payment_id),

    invoice_id INTEGER
        REFERENCES invoices(invoice_id),

    allocated_amount NUMERIC(18,2)
);

-- CREDIT NOTES

CREATE TABLE credit_notes (
    credit_note_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    invoice_id INTEGER
        REFERENCES invoices(invoice_id),

    amount NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    reason TEXT
);

-- REFUNDS

CREATE TABLE refunds (
    refund_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    credit_note_id INTEGER
        REFERENCES credit_notes(credit_note_id),

    refund_amount NUMERIC(18,2),

    refund_date DATE,

    payment_mode VARCHAR(50)
);

-- PURCHASE

CREATE TABLE purchase_orders (
    purchase_order_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    supplier_id INTEGER
        REFERENCES parties(party_id),

    purchase_order_number VARCHAR(100),

    purchase_order_date DATE,

    status VARCHAR(50),

    subtotal NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    grand_total NUMERIC(18,2)
);

CREATE TABLE purchase_order_items (
    purchase_order_item_id SERIAL PRIMARY KEY,

    purchase_order_id INTEGER
        REFERENCES purchase_orders(purchase_order_id),

    item_id INTEGER
        REFERENCES items(item_id),

    qty NUMERIC(18,3),

    rate NUMERIC(18,2),

    gst_rate NUMERIC(5,2),

    amount NUMERIC(18,2)
);

-- GRN

CREATE TABLE grn (
    grn_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    purchase_order_id INTEGER
        REFERENCES purchase_orders(purchase_order_id),

    grn_date DATE,

    warehouse_id INTEGER
        REFERENCES warehouses(warehouse_id)
);

CREATE TABLE grn_items (
    grn_item_id SERIAL PRIMARY KEY,

    grn_id INTEGER
        REFERENCES grn(grn_id),

    item_id INTEGER
        REFERENCES items(item_id),

    received_qty NUMERIC(18,3),

    accepted_qty NUMERIC(18,3),

    rejected_qty NUMERIC(18,3)
);

-- PURCHASE INVOICE

CREATE TABLE purchase_invoices (
    purchase_invoice_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    supplier_id INTEGER
        REFERENCES parties(party_id),

    grn_id INTEGER
        REFERENCES grn(grn_id),

    invoice_number VARCHAR(100),

    invoice_date DATE,

    subtotal NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    grand_total NUMERIC(18,2)
);

-- SUPPLIER PAYMENT

CREATE TABLE supplier_payments (
    supplier_payment_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    supplier_id INTEGER
        REFERENCES parties(party_id),

    payment_date DATE,

    payment_mode VARCHAR(50),

    amount_paid NUMERIC(18,2)
);

-- DEBIT NOTES

CREATE TABLE debit_notes (
    debit_note_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    purchase_invoice_id INTEGER
        REFERENCES purchase_invoices(purchase_invoice_id),

    amount NUMERIC(18,2),

    gst_amount NUMERIC(18,2),

    reason TEXT
);

-- TIMELINE

CREATE TABLE transaction_timeline (
    timeline_id SERIAL PRIMARY KEY,

    transaction_id INTEGER
        REFERENCES transactions(transaction_id),

    event_type VARCHAR(100),

    event_description TEXT,

    user_id INTEGER
        REFERENCES users(user_id),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);