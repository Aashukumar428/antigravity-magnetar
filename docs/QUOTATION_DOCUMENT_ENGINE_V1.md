# BUSINESSBUDDY ERP

# QUOTATION & DOCUMENT ENGINE V1

Version: 1.0
Status: Architecture Approved
Owner: BusinessBuddy ERP

---

# 1. OBJECTIVE

The Quotation Engine is not merely a quotation module.

It is the first implementation of the BusinessBuddy Document Engine.

This engine will be reused by:

* Quotations
* Sales Orders
* Invoices
* Purchase Orders
* Delivery Challans
* Payment Receipts
* Credit Notes
* Debit Notes

The goal is to create a highly flexible, dynamic and template-driven document generation system suitable for distributors, schools, sports suppliers, manufacturers and government vendors.

---

# 2. CORE PHILOSOPHY

The user should never feel that they are filling a database form.

The user should feel that they are preparing a professional business document.

BusinessBuddy must prioritize:

* Speed
* Flexibility
* Accuracy
* Automation
* Beautiful Output
* Custom Branding

---

# 3. QUOTATION WORKFLOW

DRAFT
↓

PREVIEW
↓

SAVE
↓

FINALIZE
↓

SEND
↓

ACCEPTED / REJECTED
↓

CONVERT TO SALES ORDER

---

# 4. QUOTATION NUMBERING

Quotation numbers will be generated using Number Series Engine.

Example:

QTN-26-27-000001

QTN-26-27-000002

QTN-26-27-000003

The next quotation number must be visible before save.

---

# 5. CUSTOMER SELECTION

User can:

Select Existing Party

OR

Create New Party Without Leaving Quotation Screen

When party selected:

Auto Load:

* Party Name
* Address
* GSTIN
* Contact Person
* Mobile
* Email
* State
* Price List

User may override values if required.

---

# 6. ITEM ENTRY EXPERIENCE

User types item name.

Dynamic search must work on:

* Item Name
* Item Code
* Barcode
* Brand
* HSN

Example:

yon

Shows:

Yonex Astrox 99
Yonex Nanoflare 700

Selecting an item auto-fills:

* Description
* HSN
* Unit
* MRP
* GST
* Brand
* Default Selling Price

All fields remain editable.

---

# 7. SILENT ITEM CREATION

If item does not exist:

User continues typing normally.

No popup.

No interruption.

No confirmation.

When quotation is saved:

System automatically creates item master entry.

Status:

PENDING_MASTER_APPROVAL

---

# 8. ITEM TABLE STRUCTURE

Default Columns:

SL NO

ITEM DESCRIPTION

HSN

QTY

UNIT

MRP

RATE

GST MODE

GST %

AMOUNT

---

# 9. GST MODE

Each row contains GST Mode.

Options:

INCLUDED

EXCLUDED

Example:

Rate = 100

GST = 18%

Qty = 10

---

GST INCLUDED

Amount = 100 × 10

= 1000

---

GST EXCLUDED

Amount = (100 + GST)

Amount = 118 × 10

= 1180

---

# 10. DISCOUNT SYSTEM

Quotation Level Option:

NONE

ITEM-WISE

OVERALL

---

ITEM-WISE

Discount column appears.

Each item can have separate discount.

---

OVERALL

Single discount row appears below items.

Discount row always remains above summary section.

---

# 11. OFFER ENGINE

Future-ready in V1.

Discount Master:

Offer Name

Discount Type

Discount Value

Start Date

End Date

Applicable Items

Applicable Categories

Applicable Customers

Active Status

Auto Apply When Conditions Match.

User may manually remove.

---

# 12. GST BREAKUP

Visible in Summary.

Taxable Amount

CGST

SGST

IGST

Total GST

Grand Total

GST breakup automatically calculated.

---

# 13. ROUND OFF

Automatic Round Off.

Example:

₹ 10,999.76

↓

₹ 11,000

Round Off:

+0.24

Displayed separately.

---

# 14. AMOUNT IN WORDS

Automatically generated.

Example:

Rupees Eleven Thousand Only

Supports Indian Numbering System.

---

# 15. DOCUMENT PREVIEW

BusinessBuddy uses:

LIVE DOCUMENT PREVIEW

NOT PDF Preview.

Preview updates instantly when:

* Item Changes
* Discount Changes
* GST Changes
* Customer Changes

No regeneration required.

---

# 16. DOCUMENT ENGINE LAYERS

Layer 1

Background Design

Layer 2

Watermark

Layer 3

Document Content

---

# 17. BACKGROUND DESIGN

User may upload:

PNG

JPG

SVG

PDF Background

Examples:

Company Letterhead

Government Format

School Proposal Format

Sports Proposal Design

Background appears on every page.

---

# 18. WATERMARK ENGINE

Options:

Text Watermark

Image Watermark

Opacity Control

Rotation Control

Position Control

Examples:

MAGNETAR™

CONFIDENTIAL

DRAFT

APPROVED

PAID

---

# 19. COMPANY BRANDING

Stored Globally.

Company Logo

Company Signature

Company Stamp

GSTIN

Bank Details

Address

Website

Email

Mobile

Templates reference these automatically.

---

# 20. MULTI-PAGE SUPPORT

Engine must support unlimited pages.

---

When table moves to next page:

Header repeats automatically.

Example:

SL NO

DESCRIPTION

QTY

RATE

GST

AMOUNT

must appear on every page.

---

# 21. SIGNATURE ENGINE

Signature appears ONLY on LAST PAGE.

Never on intermediate pages.

Never overlaps content.

Never shifts outside page.

Signature block contains:

Authorized Signatory

Signature Image

Company Stamp

Designation

---

# 22. TERMS & CONDITIONS

Three Layers:

Global Terms

Template Terms

Quotation Specific Terms

Final document merges all.

---

# 23. REVISION SYSTEM

Quotation maintains revision history.

Example:

QTN-26-27-000015

REV-0

REV-1

REV-2

Previous versions remain preserved.

---

# 24. APPROVAL FRAMEWORK

Quotation States:

DRAFT

UNDER REVIEW

APPROVED

REJECTED

SENT

ACCEPTED

EXPIRED

CONVERTED_TO_SO

Approval framework enabled in V1.

---

# 25. TEMPLATE ENGINE

Templates must be dynamic.

No hardcoded HTML.

Templates built using blocks.

Blocks:

Header

Customer Block

Quotation Info

Item Table

Summary

Terms

Signature

Footer

---

# 26. DYNAMIC ITEM TABLE

Columns generated dynamically.

Examples:

Discount Column

MRP Column

GST Column

HSN Column

can be enabled or disabled without breaking layout.

---

# 27. DYNAMIC SUMMARY

Rows generated dynamically.

Possible Rows:

Taxable Amount

Item Discount

Overall Discount

Freight

Packing

Insurance

GST

Round Off

Grand Total

---

# 28. TEMPLATE CUSTOMIZATION

User can:

Create Template

Duplicate Template

Edit Template

Set Default Template

Preview Template

Template assignment by document type.

---

# 29. DOCUMENT SHARING

Generate PDF

Download PDF

Print

Email

WhatsApp

All available directly from quotation screen.

---

# 30. ANALYTICS

Track:

Quotation Value

Conversion Rate

Acceptance Rate

Rejected Quotations

Top Customers

Top Items

Top Salesperson

---

# 31. FUTURE DOCUMENTS USING SAME ENGINE

Sales Order

Invoice

Purchase Order

Delivery Challan

Payment Receipt

Credit Note

Debit Note

No duplication of rendering logic.

Single reusable Document Engine.

---

# FINAL GOAL

BusinessBuddy should generate quotations that look better than:

Tally Prime

Marg ERP

ERPNext

Most local distributor software

while remaining simple enough for a salesperson to create in under 2 minutes.
