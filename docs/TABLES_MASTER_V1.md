# MAGNETAR ERP - MASTER TABLES V1

## TABLE 11: parties

Purpose:
Stores all business entities.

Examples:
- Customer
- Supplier
- Manufacturer
- Distributor
- Government
- School

Fields:

party_id (PK)
company_id (FK)
party_code
party_name
legal_name
party_status
credit_limit
payment_terms_days
opening_balance
balance_type
notes
created_by
created_at
updated_at

## TABLE 12: party_types
Examples:
- Customer
- Supplier
- Manufacturer
- Distributor
- Retailer
- Institution
- Government
- Transporter
- Courier
- Bank

Fields:

party_type_id (PK)
type_name
description

## TABLE 13: party_type_mapping

Purpose:
Stores mapping between parties and their types. A party can have multiple types simultaneously.

Examples:
- NIVIA can be Supplier and Manufacturer

Fields:

mapping_id (PK)
party_id (FK)
party_type_id (FK)

## TABLE 14: party_contacts

Purpose:
Stores contact information for parties.

Examples:
- Owner
- Accounts
- Purchase Manager
- Store Manager
- Principal

Fields:
- contact_id (PK)
- party_id (FK)
- contact_name
- designation
- department
- mobile
- whatsapp
- email
- birthday
- is_primary
- notes

## TABLE 15: party_addresses

Purpose:
Stores multiple addresses for each party.

One party can have:
- Billing
- Shipping
- Warehouse
- Branch

Fields:
- address_id (PK)
- party_id (FK)
- address_type
- address_line1
- address_line2
- city
- district
- state
- country
- pincode
- latitude
- longitude
- is_default

## TABLE 16: party_gst_profiles

Purpose:
Stores GST profiles. Very important. Some companies have multiple GSTINs.

Fields:
- gst_profile_id (PK)
- party_id (FK)
- gstin
- state
- state_code
- registration_type
- is_default

registration_type options:
- Regular
- Composition
- Unregistered
- SEZ
- Government

## TABLE 17: party_bank_accounts

Purpose:
Stores bank account information. Future-proof.

Fields:
- bank_account_id (PK)
- party_id (FK)
- bank_name
- branch
- account_holder
- account_number
- ifsc
- upi_id
- is_default

## TABLE 18: communication_logs

Purpose:
Stores communication history. This becomes CRM later.

Fields:
- communication_id (PK)
- party_id (FK)
- user_id (FK)
- communication_type
- subject
- notes
- communication_date
- next_followup_date

communication_type options:
- Call
- WhatsApp
- Email
- Meeting
- Visit

## TABLE 19: tasks

Purpose:
Stores follow-up tasks and action items.

Fields:
- task_id (PK)
- company_id (FK)
- party_id (FK)
- assigned_to
- title
- description
- priority
- status
- due_date
- completed_date

priority options:
- Low
- Medium
- High
- Critical

status options:
- Pending
- In Progress
- Completed
- Cancelled

## TABLE 20: ledgers

Purpose:
Very important. Every party should have a ledger. This table powers Outstanding, Receivables, Payables, Customer Statement, and Supplier Statement.

Fields:
- ledger_id (PK)
- company_id (FK)
- party_id (FK)
- transaction_type
- transaction_id
- debit
- credit
- balance
- entry_date

## TABLE 21: party_tags

Purpose:
Stores tags for party categorization.

Examples:
- VIP
- School
- Government
- Tender
- High Value
- Slow Payment

Fields:
- tag_id (PK)
- tag_name

## TABLE 22: party_tag_mapping

Purpose:
Maps parties to their tags for flexible categorization.

Fields:
- mapping_id (PK)
- party_id (FK)
- tag_id (FK)

Use Cases:
- Search: Show all VIP schools instantly

PARTY RELATIONSHIP MAP
Parties
 │
 ├── Types
 ├── Contacts
 ├── Addresses
 ├── GST Profiles
 ├── Bank Accounts
 ├── Communications
 ├── Tasks
 ├── Tags
 ├── Documents
 ├── Ledger Entries
 ├── Quotations
 ├── Sales Orders
 ├── Invoices
 ├── Payments
 ├── Dispatches
 └── Returns