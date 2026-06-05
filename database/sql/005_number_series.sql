CREATE TABLE number_series (

    series_id SERIAL PRIMARY KEY,

    company_id INTEGER
    REFERENCES companies(company_id),

    document_type VARCHAR(100),

    prefix VARCHAR(50),

    financial_year_format VARCHAR(50),

    suffix VARCHAR(50),

    current_number BIGINT DEFAULT 0,

    padding_length INTEGER DEFAULT 6,

    is_active BOOLEAN DEFAULT TRUE
);