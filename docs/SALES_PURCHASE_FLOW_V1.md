# MAGNETAR ERP SALES & PURCHASE FLOW V1

## Sales Flow

Lead / Customer
│
▼
Quotation (Optional)
│
▼
Sales Order
│
▼
Invoice
│
▼
Dispatch
│
▼
Payment
│
▼
Completed

---

Alternative Flow

Customer
│
▼
Direct Sales Order
│
▼
Invoice
│
▼
Dispatch
│
▼
Payment

---

Marketplace Flow

Amazon
Flipkart
Website
WhatsApp
Dealer
Institution
Government

```
    │
    ▼
```

Sales Order
│
▼
Invoice
│
▼
Dispatch
│
▼
Payment

---

Purchase Flow

Supplier
│
▼
Purchase Order
│
▼
GRN
│
▼
Purchase Invoice
│
▼
Supplier Payment

---

Inventory Flow

Opening Stock
│
▼
Purchase
│
▼
Warehouse
│
▼
Sales Dispatch
│
▼
Customer

---

Return Flow

Customer Return
│
▼
Return Request
│
▼
Approval
│
▼
Return Received
│
▼
Refund / Credit Note

---

Supplier Return

Supplier Return Request
│
▼
Approval
│
▼
Return Dispatch
│
▼
Debit Note

---

Compliance Flow

Invoice
│
▼
GST Records
│
├── HSN Summary
├── SAC Summary
├── GSTR-1
├── GSTR-3B
└── GST Upload Records

---

Logistics Flow

Invoice
│
▼
Dispatch
│
├── E-Way Bill
├── LR Copy
├── Tracking Number
├── POD
└── Delivery Confirmation

---

Document Flow

Transaction
│
▼
Documents
│
├── Contract
├── Agreement
├── Supply Order
├── Tender
├── GST File
├── Payment Proof
└── Version History
