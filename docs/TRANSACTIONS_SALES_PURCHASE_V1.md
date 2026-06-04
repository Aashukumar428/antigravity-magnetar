## SECTION 1: UNIVERSAL TRANSACTION ENGINE

### TABLE 40: transactions

Purpose:
Stores a master record for every business event/transaction.

Fields:
- transaction_id (PK)
- company_id (FK)
- transaction_no
- transaction_type
- party_id (FK)
- transaction_date
- status
- reference_transaction_id
- remarks
- created_by
- created_at
- updated_at

Examples (transaction_type):
- Quotation
- Sales Order
- Invoice
- Payment
- Dispatch
- Credit Note
- Refund
- Purchase Order
- GRN
- Purchase Invoice
- Supplier Payment
- Debit Note
- Return
- E-Way Bill

Benefits:
- Global Search
- Activity Timeline
- Audit Trail
- Relationship Mapping
- AI Assistant


## SECTION 2: QUOTATIONS

### TABLE 41: quotations

Purpose:
Stores quotation header information.

Fields:
- quotation_id (PK)
- transaction_id (FK)
- quotation_number
- party_id
- quotation_date
- valid_until
- price_list_id
- status
- subtotal
- discount
- gst_amount
- grand_total
- approval_status
- remarks

### TABLE 42: quotation_items

Purpose:
Line items for quotations.

Fields:
- quotation_item_id (PK)
- quotation_id (FK)
- item_type
- item_id
- description
- qty
- rate
- discount
- gst_rate
- amount

## SECTION 3: SALES ORDERS

### TABLE 43: sales_orders

Purpose:
Stores sales order header data.

Fields:
- sales_order_id (PK)
- transaction_id (FK)
- sales_order_number
- party_id
- order_source
- linked_quotation_id
- order_date
- status
- subtotal
- gst_amount
- grand_total
- remarks

order_source examples:
- Quotation
- Direct
- Website
- WhatsApp
- Amazon
- Flipkart
- Dealer
- Tender
- Institution

### TABLE 44: sales_order_items

Purpose:
Line items for sales orders.

Fields:
- sales_order_item_id (PK)
- sales_order_id
- item_type
- item_id
- qty
- rate
- discount
- gst_rate
- amount

### TABLE 45: sales_order_links

Purpose:
Support many-to-many or multiple linking between quotations and sales orders.

Fields:
- link_id
- sales_order_id
- quotation_id
## SECTION 4: INVOICES

### TABLE 46: invoices

Purpose:
Stores invoice headers and balances.

Fields:
- invoice_id (PK)
- transaction_id (FK)
- invoice_number
- party_id
- invoice_date
- billing_address_id
- shipping_address_id
- gst_profile_id
- status
- subtotal
- discount
- gst_amount
- tds_amount
- grand_total
- balance_due
- approval_status

### TABLE 47: invoice_items

Purpose:
Line items for invoices.

Fields:
- invoice_item_id
- invoice_id
- item_type
- item_id
- qty
- rate
- discount
- gst_rate
- amount

### TABLE 48: invoice_links

Purpose:
Link invoices to sales orders to support multiple SO relationships.

Fields:
- link_id
- invoice_id
- sales_order_id
## SECTION 5: PAYMENTS

### TABLE 49: payments

Purpose:
Records payments received from parties.

Fields:
- payment_id
- transaction_id
- party_id
- payment_date
- payment_mode
- bank_account_id
- amount_received
- tds_amount
- reference_number
- remarks

payment_mode examples:
- Cash
- UPI
- Bank Transfer
- Cheque
- NEFT
- RTGS
- IMPS

### TABLE 50: payment_allocations

Purpose:
Allocation of a payment across multiple invoices.

Fields:
- allocation_id
- payment_id
- invoice_id
- allocated_amount
## SECTION 6: CREDIT NOTES

### TABLE 51: credit_notes

Purpose:
Records credit notes issued against invoices.

Fields:
- credit_note_id
- transaction_id
- invoice_id
- party_id
- credit_note_date
- amount
- gst_amount
- reason

## SECTION 7: REFUNDS

### TABLE 52: refunds

Purpose:
Records refunds made to parties, often linked to credit notes.

Fields:
- refund_id
- transaction_id
- credit_note_id
- party_id
- refund_date
- refund_amount
- payment_mode
## SECTION 8: PURCHASE ORDERS

### TABLE 53: purchase_orders

Purpose:
Stores purchase order headers issued to suppliers.

Fields:
- purchase_order_id
- transaction_id
- supplier_id
- purchase_order_number
- purchase_order_date
- status
- subtotal
- gst_amount
- grand_total

### TABLE 54: purchase_order_items

Purpose:
Line items for purchase orders.

Fields:
- purchase_order_item_id
- purchase_order_id
- item_id
- qty
- rate
- gst_rate
- amount
## SECTION 9: GRN (Goods Receipt Note)

### TABLE 55: grn

Purpose:
Tracks goods received against purchase orders.

Fields:
- grn_id
- transaction_id
- purchase_order_id
- grn_number
- grn_date
- warehouse_id
- status

### TABLE 56: grn_items

Purpose:
Line items for GRNs capturing received/accepted/rejected quantities.

Fields:
- grn_item_id
- grn_id
- item_id
- received_qty
- accepted_qty
- rejected_qty
## SECTION 10: PURCHASE INVOICES

### TABLE 57: purchase_invoices

Purpose:
Purchase invoice records from suppliers.

Fields:
- purchase_invoice_id
- transaction_id
- supplier_id
- grn_id
- invoice_number
- invoice_date
- subtotal
- gst_amount
- grand_total

## SECTION 11: SUPPLIER PAYMENTS

### TABLE 58: supplier_payments

Purpose:
Payments made to suppliers.

Fields:
- supplier_payment_id
- transaction_id
- supplier_id
- payment_date
- payment_mode
- amount_paid
## SECTION 12: DEBIT NOTES

### TABLE 59: debit_notes

Purpose:
Records debit notes linked to purchase invoices.

Fields:
- debit_note_id
- transaction_id
- purchase_invoice_id
- supplier_id
- amount
- gst_amount
- reason

## SECTION 13: DISPATCHES

### TABLE 60: dispatches

Purpose:
Dispatch/shipment records related to invoices.

Fields:
- dispatch_id
- transaction_id
- invoice_id
- dispatch_number
- dispatch_date
- warehouse_id
- transporter_id
- status

### TABLE 61: dispatch_items

Purpose:
Items included in a dispatch.

Fields:
- dispatch_item_id
- dispatch_id
- item_id
- qty
## SECTION 14: TRANSPORT & TRACKING

### TABLE 62: shipment_tracking

Purpose:
Tracks shipment status for dispatches.

Fields:
- tracking_id
- dispatch_id
- transporter_name
- tracking_number
- lr_number
- tracking_status
- expected_delivery_date
- delivered_date

### TABLE 63: pod_records

Purpose:
Proof-of-delivery records for dispatches.

Fields:
- pod_id
- dispatch_id
- pod_document_id
- received_by
- received_date

## SECTION 15: RETURNS

### TABLE 64: returns

Purpose:
Header for return transactions.

Fields:
- return_id
- transaction_id
- invoice_id
- party_id
- return_date
- return_type
- status

### TABLE 65: return_items

Purpose:
Line items for returns.

Fields:
- return_item_id
- return_id
- item_id
- qty
- reason
## SECTION 16: E-WAY BILLS

### TABLE 66: eway_bills

Purpose:
E-way bill details for transport compliance.

Fields:
- eway_bill_id
- transaction_id
- invoice_id
- eway_number
- generated_date
- valid_until
- vehicle_number
- transporter_name

## SECTION 17: APPROVAL ENGINE

### TABLE 67: approval_requests

Purpose:
Tracks approval requests and workflow states for records.

Fields:
- approval_id
- workflow_id
- record_type
- record_id
- requested_by
- approved_by
- status
- remarks

## SECTION 18: ACTIVITY TIMELINE

### TABLE 68: transaction_timeline

Purpose:
Stores timeline events for transactions.

Fields:
- timeline_id
- transaction_id
- event_type
- event_description
- user_id
- created_at

Examples of timeline events:
- Quotation Created
- SO Generated
- Invoice Generated
- Dispatch Completed
- Payment Received

MAGNETAR ERP FINAL FLOW
- Quotation
     ↓
- Sales Order
     ↓
- Invoice
     ↓
- Dispatch
     ↓
- Tracking
     ↓
- Payment
     ↓
- Completed

Alternative:
- Direct SO
     ↓
- Invoice
     ↓
- Payment

Purchase:
- Purchase Order
     ↓
- GRN
     ↓
- Purchase Invoice
     ↓
- Supplier Payment