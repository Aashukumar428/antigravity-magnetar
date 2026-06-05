# MAGNETAR ERP - ENTITY RELATIONSHIP MAP (V1)

Users
│
├── Roles
│       └── Permissions
│
├── Tasks
├── Communications
└── Activity Logs

---

Parties
│
├── Party Types
├── Contacts
├── Addresses
├── GST Profiles
├── Documents
├── Communications
├── Tasks
├── Quotations
├── Sales Orders
├── Invoices
├── Payments
├── Dispatches
├── Returns
└── Ledger Entries

---

Items
│
├── Categories
├── Brands
├── Units
├── HSN
├── Pricing
├── Stock Ledger
├── Warehouses
└── Purchase / Sales Transactions

---

Services
│
├── SAC
├── Pricing
└── Sales Transactions

---

Sales Flow

Quotation
│
├── Quotation Items
│
└── Sales Orders
│
├── Sales Order Items
│
└── Invoices
│
├── Invoice Items
├── Dispatches
├── Payments
├── Credit Notes
├── E-Way Bills
└── GST Records

---

Purchase Flow

Purchase Orders
│
├── Purchase Order Items
│
└── GRN
│
├── Purchase Invoice
│
├── Supplier Payment
├── Debit Notes
└── Stock Ledger

---

Inventory

Warehouses
│
├── Stock Ledger
├── Stock Transfers
├── Adjustments
├── Returns
└── Opening Stock

---

Compliance

GST Workspace
│
├── GST Records
├── GST Uploads
├── GSTR-1
├── GSTR-3B
├── HSN Summary
├── SAC Summary
└── TDS Records

---

Logistics

Dispatch
│
├── Transporter
├── Tracking
├── LR Copy
├── POD
├── E-Way Bill
└── Returns

---

Documents

Documents
│
├── Document Versions
├── Attachments
├── Contracts
├── Agreements
├── GST Files
├── Tender Files
└── Payment Proofs

Settings
 └── Number Series

      Quotation

      Prefix:
      QTN

      FY:
      26-27

      Current:
      125

      Preview:
      QTN-26-27-000126

      Sports
 ├── Badminton
 ├── Cricket
 ├── Football
 ├── Basketball
 └── Gym Equipment