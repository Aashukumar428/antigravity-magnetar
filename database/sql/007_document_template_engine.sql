CREATE TABLE document_templates
(
template_id SERIAL PRIMARY KEY,

company_id INTEGER NOT NULL
REFERENCES companies(company_id)
ON DELETE CASCADE,

template_name VARCHAR(255) NOT NULL,

document_type VARCHAR(100) NOT NULL,

description TEXT,

is_default BOOLEAN DEFAULT FALSE,

status VARCHAR(30)
DEFAULT 'ACTIVE',

created_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP,

updated_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE document_template_settings
(
setting_id SERIAL PRIMARY KEY,

template_id INTEGER NOT NULL
REFERENCES document_templates(template_id)
ON DELETE CASCADE,

page_size VARCHAR(30)
DEFAULT 'A4',

orientation VARCHAR(20)
DEFAULT 'PORTRAIT',

margin_top NUMERIC(10,2)
DEFAULT 10,

margin_bottom NUMERIC(10,2)
DEFAULT 10,

margin_left NUMERIC(10,2)
DEFAULT 10,

margin_right NUMERIC(10,2)
DEFAULT 10,

font_family VARCHAR(100)
DEFAULT 'Arial',

font_size INTEGER
DEFAULT 10,

primary_color VARCHAR(20),

secondary_color VARCHAR(20),

show_logo BOOLEAN
DEFAULT TRUE,

show_watermark BOOLEAN
DEFAULT TRUE,

show_signature BOOLEAN
DEFAULT TRUE,

show_footer BOOLEAN
DEFAULT TRUE,

show_terms BOOLEAN
DEFAULT TRUE,

show_qr BOOLEAN
DEFAULT FALSE,

signature_last_page_only BOOLEAN
DEFAULT TRUE,

repeat_table_header BOOLEAN
DEFAULT TRUE,

show_page_numbers BOOLEAN
DEFAULT TRUE,

created_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE document_template_assets
(
asset_id SERIAL PRIMARY KEY,

template_id INTEGER NOT NULL
REFERENCES document_templates(template_id)
ON DELETE CASCADE,

asset_type VARCHAR(50) NOT NULL,

asset_name VARCHAR(255),

asset_path TEXT,

display_order INTEGER
DEFAULT 1,

status VARCHAR(30)
DEFAULT 'ACTIVE',

created_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE document_template_sections
(
section_id SERIAL PRIMARY KEY,

template_id INTEGER NOT NULL
REFERENCES document_templates(template_id)
ON DELETE CASCADE,

section_name VARCHAR(100)
NOT NULL,

is_visible BOOLEAN
DEFAULT TRUE,

display_order INTEGER
DEFAULT 1,

settings_json JSONB,

created_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE document_template_columns
(
column_id SERIAL PRIMARY KEY,

template_id INTEGER NOT NULL
REFERENCES document_templates(template_id)
ON DELETE CASCADE,

column_name VARCHAR(100)
NOT NULL,

display_name VARCHAR(100)
NOT NULL,

is_visible BOOLEAN
DEFAULT TRUE,

display_order INTEGER
DEFAULT 1,

width_percentage NUMERIC(5,2),

alignment VARCHAR(20)
DEFAULT 'LEFT'

);

CREATE TABLE document_template_terms
(
term_id SERIAL PRIMARY KEY,

template_id INTEGER NOT NULL
REFERENCES document_templates(template_id)
ON DELETE CASCADE,

term_text TEXT NOT NULL,

display_order INTEGER
DEFAULT 1,

is_active BOOLEAN
DEFAULT TRUE,

created_at TIMESTAMP
DEFAULT CURRENT_TIMESTAMP

);

CREATE INDEX idx_document_templates_company
ON document_templates(company_id);

CREATE INDEX idx_document_templates_type
ON document_templates(document_type);

CREATE INDEX idx_document_template_assets_template
ON document_template_assets(template_id);

CREATE INDEX idx_document_template_sections_template
ON document_template_sections(template_id);

CREATE INDEX idx_document_template_columns_template
ON document_template_columns(template_id);

CREATE INDEX idx_document_template_terms_template
ON document_template_terms(template_id);
