# System Specification: Flexible Document Engine & Quotation Module

This specification defines the complete database schema and architecture for an enterprise‑grade **Document Engine**.  
By moving from a rigid two‑table setup to a decoupled, block‑based, configuration‑driven structure, the same engine seamlessly handles **Quotations**, **Sales Orders**, and **Invoices** without schema changes.

---

## 1. Architectural Vision & Design Decisions

### 1.1 Document Rendering Pipeline
The document engine **never** generates a PDF directly from raw database rows.  
Data flows through a strict transformation pipeline:



### 1.2 Future‑Proofing Strategy
Once this architecture is in place, adding new document workflows requires minimal effort:
* **Quotation** → `Document Type = QUOTATION`
* **Sales Order** → `Document Type = SALES_ORDER`
* **Invoice** → `Document Type = INVOICE`

---

## 2. Database Schema Blueprint

### 2.1 Core Transaction Tables

#### `quotations` (Main Document Header)
Tracks document identity, financial summaries, and workflow state.

| Field Name          | Context / Enums / Notes                                         |
| :------------------ | :-------------------------------------------------------------- |
| `quotation_id`      | Primary Key                                                     |
| `transaction_id`    | Internal transaction mapping                                    |
| `quotation_number`  | External identifier (e.g., `QTN-26-27-000015`)                  |
| `revision_no`       | Active version (e.g., `REV-0`, `REV-1`)                         |
| `party_id`          | Foreign Key to Customer                                         |
| `quotation_date`    | Date of issue                                                   |
| `valid_until`       | Expiry / validity window                                        |
| `price_list_id`     | Linked commercial tier or rate card                             |
| `status`            | Workflow state                                                  |
| `approval_status`   | Internal authorization state                                    |
| `subtotal`          | Total before taxes/discounts                                    |
| `item_discount`     | Sum of line‑item discounts                                      |
| `overall_discount`  | Global discount at header level                                 |
| `taxable_amount`    | Value subject to taxation                                       |
| `cgst_amount`       | Central GST amount                                              |
| `sgst_amount`       | State GST amount                                                |
| `igst_amount`       | Integrated GST amount                                           |
| `gst_amount`        | Cumulative tax total                                            |
| `round_off`         | Adjustment for grand total alignment                            |
| `grand_total`       | Net payable amount                                              |
| `remarks`           | Internal notes / client callouts                                |
| `template_id`       | Assigned visual layout                                          |
| `created_by`        | Audit – created by                                              |
| `updated_by`        | Audit – last updated by                                         |
| `created_at`        | Creation timestamp                                              |
| `updated_at`        | Modification timestamp                                          |

> **Why `revision_no` here?**  
> - `QTN-26-27-000015` | `REV-0`  
> - `QTN-26-27-000015` | `REV-1` – same quotation, updated state

---

#### `quotation_items` (Line Item Rows)
Holds individual product/service lines with pricing, tax, and discount details.

| Field Name          | Context / Enums / Notes                                         |
| :------------------ | :-------------------------------------------------------------- |
| `quotation_item_id` | Primary Key                                                     |
| `quotation_id`      | FK to `quotations`                                              |
| `line_no`           | Sort order                                                      |
| `item_type`         | Product, Service, Custom Asset …                                |
| `item_id`           | FK to item master                                               |
| `description`       | Customised line description                                     |
| `hsn_id`            | Tax classification code                                         |
| `qty`               | Quantity                                                        |
| `unit_id`           | Unit of Measurement (UOM)                                       |
| `mrp`               | Maximum Retail Price (reference)                                |
| `rate`              | Base selling price per unit                                     |
| `gst_mode`          | **Enums:** `INCLUDED`, `EXCLUDED`                               |
| `gst_rate`          | Applied GST percentage                                          |
| `discount_type`     | **Enums:** `NONE`, `PERCENTAGE`, `AMOUNT`                       |
| `discount_value`    | Numerical discount (percentage or flat amount)                  |
| `taxable_amount`    | Net value after discount, before tax                            |
| `gst_amount`        | Realised tax for this line                                      |
| `final_amount`      | Total line cost (`taxable_amount` + `gst_amount`)               |

---

#### `quotation_revisions` (Historical Document Ledger)
**Never overwrites history.** Every manual save increments the revision number and stores a full snapshot.

| Field Name        | Context / Enums / Notes                                         |
| :---------------- | :-------------------------------------------------------------- |
| `revision_id`     | Primary Key                                                     |
| `quotation_id`    | FK to `quotations`                                              |
| `revision_no`     | e.g., `REV-1`                                                   |
| `snapshot_json`   | Complete document state at this point in time                   |
| `revision_notes`  | Why the revision happened (e.g., “Supplier price update”)       |
| `created_by`      | Audit user                                                      |
| `created_at`      | Revision timestamp                                              |

> **Why `snapshot_json`?**  
> Customer addresses, catalogue prices, or terms may change over time.  
> Storing the full document as JSON preserves a flawless point‑in‑time record.
> ```json
> {
>   "customer": { ... },
>   "items": [ ... ],
>   "summary": { ... },
>   "terms": [ ... ],
>   "settings": { ... }
> }
> ```

---

### 2.2 Template Engine & Visual Structure

#### `document_templates` (Layout Hub)
Defines visual themes for different business channels or client tiers.

| Field Name       | Context / Enums / Notes                                         |
| :--------------- | :-------------------------------------------------------------- |
| `template_id`    | Primary Key                                                     |
| `company_id`     | Multi‑tenant support                                            |
| `template_name`  | e.g., *Standard Quotation*, *School Quotation*                  |
| `document_type`  | `QUOTATION` / `SALES_ORDER` / `INVOICE`                         |
| `background_id`  | FK to `document_backgrounds`                                    |
| `watermark_id`   | FK to `watermark_master`                                        |
| `is_default`     | Boolean                                                         |
| `status`         | Active / Inactive                                               |
| `created_at`     | Timestamp                                                       |

**Examples:**  
- Standard Quotation  
- School Quotation  
- Government Tender  
- Sports Academy Template  

---

#### `template_blocks` (Modular Content Units)
Each template is built from configurable blocks – completely flexible, no code changes required for layout adjustments.

| Field Name       | Context / Enums / Notes                                         |
| :--------------- | :-------------------------------------------------------------- |
| `block_id`       | Primary Key                                                     |
| `template_id`    | FK to `document_templates`                                      |
| `block_type`     | **Enums:** `HEADER`, `CUSTOMER`, `DOCUMENT_INFO`, `ITEM_TABLE`, `SUMMARY`, `TERMS`, `SIGNATURE`, `FOOTER` |
| `position_order` | Sort sequence                                                   |
| `settings_json`  | Block‑specific configuration                                    |
| `is_visible`     | Boolean                                                         |

> **`settings_json` example:**
> ```json
> {
>   "show_hsn": true,
>   "show_discount": true,
>   "show_mrp": false
> }
> ```

---

#### `quotation_terms` (Legal & Operational Clauses)
Dynamic terms merged from multiple layers – global, template‑specific, and custom.

| Field Name      | Context / Enums / Notes                                         |
| :-------------- | :-------------------------------------------------------------- |
| `term_id`       | Primary Key                                                     |
| `quotation_id`  | FK to `quotations`                                              |
| `term_type`     | **Enums:** `GLOBAL`, `TEMPLATE`, `CUSTOM`                       |
| `term_text`     | Clause content                                                  |
| `sort_order`    | Display order                                                   |

**Merging logic:** The engine automatically combines terms of all three types.

---

### 2.3 Commercial & Visual Assets

#### `discount_master` (Offer Engine)
Manages time‑bound, rule‑based discounts applicable at various levels.

| Field Name      | Context / Enums / Notes                                         |
| :-------------- | :-------------------------------------------------------------- |
| `discount_id`   | Primary Key                                                     |
| `discount_name` | e.g., *Summer Sale*, *Dealer Offer*                             |
| `discount_type` | `PERCENTAGE` / `AMOUNT`                                         |
| `discount_value`| Numeric value                                                   |
| `start_date`    | Offer start                                                     |
| `end_date`      | Offer expiry                                                    |
| `apply_on`      | **Enums:** `ITEM`, `CATEGORY`, `PARTY`, `PRICE_LIST`            |
| `status`        | Active / Inactive                                               |

---

#### `document_backgrounds` (Stationery Assets)
PDF background templates (letterheads, themed borders).

| Field Name        | Context / Enums / Notes                                         |
| :---------------- | :-------------------------------------------------------------- |
| `background_id`   | Primary Key                                                     |
| `company_id`      | Multi‑tenant                                                    |
| `background_name` | e.g., *Letterhead*, *Corporate Theme*                           |
| `background_file` | Image / PDF path                                                |
| `page_size`       | `A4`, `LETTER` …                                                |
| `orientation`     | `PORTRAIT` / `LANDSCAPE`                                        |
| `is_active`       | Boolean                                                         |

**Examples:** Letterhead, Corporate Theme, Sports Theme, Gov Tender Theme.

---

#### `watermark_master` (Security Overlay)
Dynamic watermarks for authenticity and confidentiality.

| Field Name        | Context / Enums / Notes                                         |
| :---------------- | :-------------------------------------------------------------- |
| `watermark_id`    | Primary Key                                                     |
| `watermark_name`  | e.g., *MAGNETAR™*, *CONFIDENTIAL*                               |
| `watermark_type`  | `TEXT` / `IMAGE`                                                |
| `watermark_text`  | Text content                                                    |
| `watermark_image` | Image path                                                      |
| `opacity`         | 0.0 – 1.0                                                       |
| `rotation`        | Degrees                                                         |
| `position_x`      | Horizontal position (percentage or absolute)                    |
| `position_y`      | Vertical position                                               |

---

#### `document_settings` (Global Rendering Directives)
Company‑wide, fine‑grained control over document appearance.

| Field Name                  | Context / Enums / Notes                     |
| :-------------------------- | :------------------------------------------ |
| `setting_id`                | Primary Key                                 |
| `company_id`                | Multi‑tenant                                |
| `show_logo`                 | Boolean                                     |
| `show_signature`            | Boolean                                     |
| `show_stamp`                | Boolean                                     |
| `show_bank_details`         | Boolean                                     |
| `show_gst_breakup`          | Boolean                                     |
| `repeat_table_header`       | Repeat header on each page                  |
| `signature_last_page_only`  | Boolean                                     |
| `auto_round_off`            | Boolean                                     |
| `amount_in_words`           | Boolean                                     |
| `default_template_id`       | FK to `document_templates`                  |

---

## 3. Implementation Roadmap

### Immediate Action – SQL Migration
Before writing any Quotation API, **lock the database schema** by creating and deploying:

# System Specification: Document Engine – Final Architecture V1

This document is the **authoritative schema blueprint** for the enterprise-grade Document Engine.  
It reflects the corrected, future‑proof architecture where a single set of generic tables drives **Quotations, Sales Orders, Invoices, Purchase Orders, Delivery Challans** – and any future document type – through a unified pipeline.

---

## 1. Architectural Correction – Why Generic Document Tables?

Instead of maintaining separate, nearly identical tables for each document type (e.g., `quotations`, `sales_orders`, `invoices`), the engine now uses **one generic master table: `documents`**.

All document types share the same structural DNA:
- Header
- Customer / Party information
- Line items
- Terms & conditions
- Financial summary
- Revisions

The only discriminator is a single column: **`document_type`**.

| document_id | document_type   |
|-------------|-----------------|
| 1           | `QUOTATION`     |
| 2           | `SALES_ORDER`   |
| 3           | `INVOICE`       |
| 4           | `PURCHASE_ORDER`|
| 5           | `DELIVERY_CHALLAN` |

This guarantees that the **same engine, renderer, preview, template system, and revision logic** serve all workflows without code duplication or schema migration.

---

## 2. Final Architecture – Core Tables

The entire document engine rests on **11 core tables**, organised by concern:

**Visual & Stationery**
- `document_backgrounds`
- `watermark_master`
- `company_signatures`

**Template & Layout**
- `document_templates`
- `template_blocks`
- `document_settings`

**Pricing & Offers**
- `discount_master`

**Transactional Core**
- `documents`
- `document_items`
- `document_terms`
- `document_revisions`

---

## 3. Detailed Table Schemas

### 3.1 `documents` – Master Document Table

| Column               | Description / Notes                                                    |
|----------------------|------------------------------------------------------------------------|
| `document_id`        | Primary Key                                                            |
| `company_id`         | Multi‑tenant identifier                                                |
| `document_type`      | `QUOTATION`, `SALES_ORDER`, `INVOICE`, `PURCHASE_ORDER`, etc.          |
| `document_number`    | External identifier (e.g., `QTN-26-27-000015`)                         |
| `revision_no`        | Active revision, e.g. `REV-0`, `REV-1`                                 |
| `transaction_id`     | Optional link to internal transaction                                  |
| `party_id`           | FK to customer / supplier master                                       |
| `party_snapshot_json`| Frozen copy of party details at document creation time                 |
| `document_date`      | Date of issue                                                          |
| `valid_until`        | Expiry / validity window                                               |
| `price_list_id`      | FK to price list / rate card                                           |
| `template_id`        | FK to `document_templates`                                             |
| `status`             | Workflow state (draft, sent, accepted, …)                              |
| `approval_status`    | Internal approval state                                                |
| `is_locked`          | Boolean – prevents further edits if true                              |
| `subtotal`           | Sum of line items before discounts & taxes                             |
| `item_discount`      | Total line‑level discounts                                             |
| `overall_discount`   | Global discount applied at header level                                |
| `taxable_amount`     | Amount on which tax is calculated                                      |
| `cgst_amount`        | Central GST                                                            |
| `sgst_amount`        | State GST                                                              |
| `igst_amount`        | Integrated GST                                                         |
| `gst_amount`         | Total GST                                                              |
| `round_off`          | Adjustment to make grand total a whole number                          |
| `grand_total`        | Net payable amount                                                     |
| `remarks`            | Internal / external notes                                              |
| `created_by`         | Audit user                                                             |
| `created_at`         | Creation timestamp                                                     |
| `updated_at`         | Last modification timestamp                                            |

---

### 3.2 `document_items` – Line Items

| Column              | Description / Notes                                                    |
|---------------------|------------------------------------------------------------------------|
| `document_item_id`  | Primary Key                                                            |
| `document_id`       | FK to `documents`                                                      |
| `line_no`           | Sort order                                                             |
| `item_type`         | Product, Service, Charge, etc.                                         |
| `item_id`           | FK to item master                                                      |
| `item_snapshot_json`| Frozen item details (description, HSN, etc.) at document creation      |
| `description`       | Custom line‑level description                                          |
| `hsn_id`            | FK to HSN master                                                       |
| `hsn_code`          | Denormalised HSN code for quick access                                 |
| `unit_id`           | FK to unit of measurement master                                       |
| `unit_name`         | Denormalised unit name (e.g., “PCS”, “KG”)                              |
| `qty`               | Quantity                                                               |
| `mrp`               | Maximum Retail Price (for reference)                                   |
| `rate`              | Unit selling price before tax                                          |
| `gst_mode`          | `INCLUDED` / `EXCLUDED`                                                |
| `gst_rate`          | Applicable tax percentage                                              |
| `discount_type`     | `NONE`, `PERCENTAGE`, `AMOUNT`                                         |
| `discount_value`    | Discount value according to type                                       |
| `taxable_amount`    | Net amount after discount, before tax                                  |
| `gst_amount`        | Tax for this line                                                      |
| `final_amount`      | `taxable_amount` + `gst_amount`                                        |

---

### 3.3 `document_terms` – Terms & Conditions

| Column         | Description                                                             |
|----------------|-------------------------------------------------------------------------|
| `term_id`      | Primary Key                                                             |
| `document_id`  | FK to `documents`                                                       |
| `term_type`    | `GLOBAL`, `TEMPLATE`, `CUSTOM`                                          |
| `term_text`    | Free‑text clause                                                        |
| `sort_order`   | Display sequence                                                        |

---

### 3.4 `document_revisions` – Immutable History Ledger

Every save that increments the document’s `revision_no` writes a **complete, unalterable snapshot** here.

| Column           | Description                                                             |
|------------------|-------------------------------------------------------------------------|
| `revision_id`    | Primary Key                                                             |
| `document_id`    | FK to `documents`                                                       |
| `revision_no`    | Revision tag, e.g. `REV-1`                                              |
| `snapshot_json`  | Full JSON of the document state at this point                           |
| `revision_notes` | Reason for revision (e.g., “Price update from supplier”)                |
| `created_by`     | Audit user                                                              |
| `created_at`     | Revision timestamp                                                      |

> **`snapshot_json`** includes: customer, items, summary, terms, settings – guaranteeing a perfect historical record even if master data changes later.

---

### 3.5 `company_signatures` – Signature & Stamp Assets

| Column            | Description                                                             |
|-------------------|-------------------------------------------------------------------------|
| `signature_id`    | Primary Key                                                             |
| `company_id`      | Multi‑tenant                                                            |
| `signature_name`  | Label (e.g., “Authorised Signatory – Finance”)                          |
| `designation`     | Job title displayed under signature                                     |
| `signature_file`  | Image / path of signature                                                |
| `stamp_file`      | Image / path of official stamp                                           |
| `is_default`      | Boolean – used when no specific signature is selected                   |

---

### 3.6 `document_templates` – Layout Hub

| Column           | Description                                                             |
|------------------|-------------------------------------------------------------------------|
| `template_id`    | Primary Key                                                             |
| `company_id`     | Multi‑tenant                                                            |
| `template_name`  | e.g., “Standard Quotation”, “Government Tender”                         |
| `document_type`  | Which document type this template applies to (can be `NULL` for all)    |
| `background_id`  | FK to `document_backgrounds`                                            |
| `watermark_id`   | FK to `watermark_master`                                                |
| `is_default`     | Boolean                                                                 |
| `status`         | Active / Inactive                                                       |
| `created_at`     | Timestamp                                                               |

---

### 3.7 `template_blocks` – Modular Layout Components

| Column           | Description                                                             |
|------------------|-------------------------------------------------------------------------|
| `block_id`       | Primary Key                                                             |
| `template_id`    | FK to `document_templates`                                              |
| `block_type`     | `HEADER`, `CUSTOMER`, `DOCUMENT_INFO`, `ITEM_TABLE`, `SUMMARY`, `TERMS`, `SIGNATURE`, `FOOTER` |
| `position_order` | Display sequence                                                        |
| `settings_json`  | Fine‑grained controls (e.g., `{"show_hsn": true, "show_mrp": false}`)  |
| `is_visible`     | Boolean                                                                 |

---

### 3.8 `document_settings` – Global Rendering Directives

| Column                     | Description                                                          |
|----------------------------|----------------------------------------------------------------------|
| `setting_id`               | Primary Key                                                          |
| `company_id`               | Multi‑tenant                                                         |
| `show_logo`                | Boolean                                                              |
| `show_signature`           | Boolean                                                              |
| `show_stamp`               | Boolean                                                              |
| `show_bank_details`        | Boolean                                                              |
| `show_gst_breakup`         | Boolean                                                              |
| `repeat_table_header`      | Repeat header on each PDF page                                      |
| `signature_last_page_only` | Boolean                                                              |
| `auto_round_off`           | Boolean                                                              |
| `amount_in_words`          | Boolean                                                              |
| `default_template_id`      | FK to `document_templates` – fallback template                       |

---

### 3.9 `discount_master` – Offer Engine

| Column          | Description                                                             |
|-----------------|-------------------------------------------------------------------------|
| `discount_id`   | Primary Key                                                             |
| `discount_name` | e.g., “Summer Sale”, “Dealer Offer”                                     |
| `discount_type` | `PERCENTAGE` / `AMOUNT`                                                 |
| `discount_value`| Numeric value                                                           |
| `start_date`    | Offer start date                                                        |
| `end_date`      | Offer expiry date                                                       |
| `apply_on`      | `ITEM`, `CATEGORY`, `PARTY`, `PRICE_LIST`                               |
| `status`        | Active / Inactive                                                       |

---

### 3.10 `document_backgrounds` – Stationery & Themes

| Column            | Description                                                             |
|-------------------|-------------------------------------------------------------------------|
| `background_id`   | Primary Key                                                             |
| `company_id`      | Multi‑tenant                                                            |
| `background_name` | e.g., “Letterhead”, “Corporate Theme”                                   |
| `background_file` | Image / PDF path                                                        |
| `page_size`       | `A4`, `LETTER`, etc.                                                    |
| `orientation`     | `PORTRAIT` / `LANDSCAPE`                                                |
| `is_active`       | Boolean                                                                 |

---

### 3.11 `watermark_master` – Security Overlays

| Column            | Description                                                             |
|-------------------|-------------------------------------------------------------------------|
| `watermark_id`    | Primary Key                                                             |
| `watermark_name`  | e.g., “MAGNETAR™”, “DRAFT”, “CONFIDENTIAL”                              |
| `watermark_type`  | `TEXT` or `IMAGE`                                                       |
| `watermark_text`  | Text to display (if `TEXT` type)                                        |
| `watermark_image` | Image path (if `IMAGE` type)                                            |
| `opacity`         | 0.0 – 1.0                                                              |
| `rotation`        | Degrees                                                                 |
| `position_x`      | Horizontal placement                                                    |
| `position_y`      | Vertical placement                                                      |

---

## 4. Future Proofing & Implementation Roadmap

With this architecture, adding a new document type (e.g., `CREDIT_NOTE`) requires **zero schema changes** – only a new `document_type` value, a template, and configuration.

**Immediate action:**  
Create and freeze the migration file: