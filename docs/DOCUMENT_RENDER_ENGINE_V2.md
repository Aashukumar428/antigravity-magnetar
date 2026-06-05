# DOCUMENT RENDER ENGINE V2

## OBJECTIVE

Create a fully dynamic rendering engine capable of rendering:

* Quotation
* Sales Order
* Invoice
* Purchase Order
* Proforma Invoice
* Delivery Challan

using a single rendering framework.

---

## COMPANY BLOCK

Displays:

* Company Name
* Legal Name
* GSTIN
* PAN
* Mobile
* Email
* Website
* Address
* Logo

---

## CUSTOMER BLOCK

Displays:

* Customer Name
* Legal Name
* GSTIN
* Contact Person
* Mobile
* Billing Address
* Shipping Address

---

## DOCUMENT BLOCK

Displays:

* Document Number
* Document Date
* Valid Until
* Reference Number
* Revision Number

---

## ITEM TABLE

Dynamic Columns:

* SL No
* Item Name
* HSN
* Qty
* Unit
* MRP
* Rate
* Discount
* GST %
* Taxable Value
* GST Amount
* Amount

Column visibility controlled by template.

---

## GST MODES

Mode A

GST % + GST Amount

Mode B

CGST % + CGST Amount
SGST % + SGST Amount

Mode C

IGST % + IGST Amount

Mode D

Merged GST Cell

---

## FOOTER TOTALS

Always show:

* Taxable Total
* GST Total
* Grand Total

---

## GST BREAKUP TABLE

Optional.

Grouped by GST Rate.

Example:

18% GST
Taxable: 100000
GST: 18000

---

## BANK DETAILS BLOCK

Optional.

Displays:

* Bank Name
* Account Holder
* Account Number
* IFSC
* UPI

---

## WATERMARK ENGINE

Supported:

* Text Watermark
* Image Watermark
* Custom Background Image

Opacity configurable.

---

## PDF RULES

* Repeat table header on every page
* Signature only on last page
* Terms before signature
* Page numbers in footer

---

## MULTI PAGE ENGINE

If items overflow:

* Continue item table on next page
* Repeat table header
* Move signature to last page only

---

## FUTURE READY

Compatible with:

* Quotation
* Invoice
* Sales Order
* Purchase Order
* Delivery Challan
* Credit Note
* Debit Note

