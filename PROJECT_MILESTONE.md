# BusinessBuddy ERP

## Milestone

v0.9-quotation-stable

Date: 2026-06-06

---

# Completed Modules

## Master Data

### Company

* Company Creation
* Company Listing

### Parties

* Customer Creation
* Party Management

### Party Contacts

* Multiple Contacts
* Primary Contact Support

### Party Addresses

* Multiple Addresses
* Default Address Support

### Party GST Profiles

* GSTIN Storage
* State Code Storage
* Default GST Profile

### Units

* Unit Master

### Categories

* Category Master

### Brands

* Brand Master

### HSN Master

* HSN Creation
* HSN Mapping

### SAC Master

* SAC Creation

### Price Lists

* Multiple Price Lists

### Items

* Item Master
* Inventory Enabled Flag
* GST Override Support

### Item Prices

* Price List Based Pricing

### Customer Pricing

* Customer Specific Pricing

---

# Quotation Engine

## Core Features

* Auto Quotation Number Generation
* Transaction Record Creation
* Draft Status Creation
* Rollback Support
* Amount In Words
* Round Off Calculation

---

## Customer Snapshot System

Quotation stores permanent snapshot of:

* Customer Name
* Legal Name
* Address
* City
* State
* State Code
* Pincode
* GSTIN
* Contact Person
* Mobile Number
* Email Address

Snapshot remains unchanged even if customer master changes later.

---

## Item Snapshot System

Quotation Item stores:

* Item Name
* HSN Code
* Unit
* MRP Placeholder

Snapshot remains unchanged even if item master changes later.

---

## GST Engine

### Supported

* IGST
* CGST + SGST

### GST Modes

* GST Exclusive
* GST Inclusive

### Tax Calculation

* Taxable Value
* GST Amount
* CGST Amount
* SGST Amount
* IGST Amount

---

## Rendering Engine

### Dynamic Columns

* MRP
* Discount
* GST
* CGST
* SGST

### Dynamic Footer

* Auto Column Alignment
* GST Totals
* Taxable Totals
* Grand Totals

### Summary Section

* Taxable Amount
* GST Amount
* Round Off
* Grand Total

### GST Breakup Section

For Split GST:

* CGST Total
* SGST Total

For IGST:

* IGST Total

---

# Tested Scenarios

## Test 1

GST Exclusive
Single Item
IGST

Status:
PASS

---

## Test 2

GST Exclusive
Single Item
CGST + SGST

Status:
PASS

---

## Test 3

GST Exclusive
Multiple Items
CGST + SGST

Status:
PASS

---

## Test 4

GST Inclusive
Single Item
CGST + SGST

Status:
PASS

Expected:
Taxable = 10000
GST = 1800
Grand Total = 11800

Actual:
Taxable = 10000
GST = 1800
Grand Total = 11800

PASS

---

# Known Improvements

* Better footer visual alignment
* Quotation PDF generation
* Quotation Approval Workflow
* Revision History
* Email Sharing

---

# Next Target

Sales Order Module

Flow:

Quotation
↓
Sales Order
↓
Delivery Challan
↓
Sales Invoice
↓
Inventory Movement
↓
Ledger Posting
