# DOCUMENT TEMPLATE ENGINE DATABASE V1

## PURPOSE

Store reusable templates for the following document types:

* Quotation
* Sales Order
* Invoice
* Purchase Order
* Payment Receipt
* Delivery Challan

Each company can create unlimited templates.

---

## TABLE 1: document_templates

Stores template master.

Columns:

* template_id
* company_id
* template_name
* document_type
* is_default
* status
* created_at
* updated_at

Examples:

* Template 1: Government Tender — Quotation
* Template 2: Retail Sales — Invoice
* Template 3: School Supply — Quotation

---

## TABLE 2: document_template_settings

Stores visual settings.

Columns:

* setting_id
* template_id
* page_size
* orientation
* margin_top
* margin_bottom
* margin_left
* margin_right
* font_family
* font_size
* primary_color
* secondary_color
* show_logo
* show_watermark
* show_signature
* show_footer
* show_terms
* show_qr

---

## TABLE 3: document_template_assets

Stores uploaded assets.

Columns:

* asset_id
* template_id
* asset_type
* asset_path
* asset_name
* status
* created_at

Asset Types:

* LOGO
* WATERMARK
* BACKGROUND
* SIGNATURE
* STAMP
* HEADER_IMAGE
* FOOTER_IMAGE

---

## TABLE 4: document_template_sections

Stores visibility of sections.

Columns:

* section_id
* template_id
* section_name
* is_visible
* display_order
* settings_json

Section Examples:

* COMPANY_HEADER
* CUSTOMER_BLOCK
* DOCUMENT_INFO
* ITEM_TABLE
* GST_SUMMARY
* TOTAL_SUMMARY
* AMOUNT_WORDS
* TERMS
* SIGNATURE
* FOOTER

---

## TABLE 5: document_template_columns

Dynamic item table columns.

Columns:

* column_id
* template_id
* column_name
* display_name
* is_visible
* display_order
* width_percentage

Examples:

* item_name — Item Description
* qty — Qty
* rate — Rate
* discount — Discount
* gst_rate — GST%
* amount — Amount

---

## TABLE 6: document_template_terms

Default terms.

Columns:

* term_id
* template_id
* term_text
* display_order
* is_active

---

## TABLE 7: document_template_history

Tracks template changes.

Columns:

* history_id
* template_id
* action
* user_id
* remarks
* created_at

Examples:

* Template Updated
* Watermark Changed
* Logo Replaced
* Signature Updated
* Terms Modified

---

# FINAL ARCHITECTURE DECISIONS

## DECISION 1
One Template Engine

All documents use same engine.

Supported:

* Quotation
* Sales Order
* Invoice
* Purchase Order
* Delivery Challan
* Payment Receipt
* Credit Note
* Debit Note

No document-specific template tables.

---

## DECISION 2
Template stores structure only.

Document stores data.

Template never stores:

* Customer
* Item
* GST
* Totals

Template only controls:

* Layout
* Visibility
* Styling

---

## DECISION 3
Item Table is Dynamic

Columns can be enabled/disabled.

Examples:

Template A

* Item
* Qty
* Rate
* Amount

---

Template B

* Item
* HSN
* MRP
* Qty
* Rate
* GST
* Amount

---

Template C

* Item
* Description
* HSN
* MRP
* Qty
* Discount
* GST
* Amount

---

No code changes required.

---

## DECISION 4
Signature appears only on last page.

Never on intermediate pages.

---

## DECISION 5
Item Table Header repeats on every page.

---

## DECISION 6
Summary block appears after final item row only.

Contains:

* Taxable Amount
* Discount
* GST
* Round Off
* Grand Total
* Amount In Words

---

## DECISION 7
Terms & Conditions appear after summary.

---

## DECISION 8
Company Signature appears after terms.

---

## DECISION 9
Footer always remains at bottom of page.

Independent from content height.

---

## DECISION 10
Background design supports:

* First Page
* All Pages
* Last Page
* Custom Pages

---

## DECISION 11
Watermark supports:

* Text
* Image
* Opacity
* Rotation
* Position

---

## DECISION 12
Template Preview must render:

* HTML
* PDF
* Print

using same layout engine.

No duplicate rendering logic.

---

## DECISION 13
Future support:

* Google Docs Import
* DOCX Template Import
* Drag & Drop Builder

without database redesign.
