# MAGNETAR ERP - ITEMS, PRICING & INVENTORY V1

This document lists tables related to items, pricing and inventory in a concise, consistent format: Purpose, Examples, Fields.

--

## TABLE 23: categories
Purpose:
Stores hierarchical product categories.

Examples:
- Sports
    - Cricket
    - Basketball
    - Football
- Electronics
- Services

Fields:
- category_id (PK)
- company_id (FK)
- parent_category_id
- category_code
- category_name
- description
- status
- created_at
- updated_at

## TABLE 24: brands
Purpose:
Stores brands associated with items.

Examples:
- Nivia
- Cosco
- Yonex
- SG
- SS

Fields:
- brand_id (PK)
- company_id (FK)
- brand_code
- brand_name
- description
- status

## TABLE 25: units
Purpose:
Defines units of measure used for items.

Examples:
- Nos
- Pair
- Set
- Kg
- Box
- Packet
- Meter
- Litre

Fields:
- unit_id (PK)
- company_id (FK)
- unit_name
- unit_short_name
- decimal_allowed

## TABLE 26: hsn_master
Purpose:
HSN codes and default GST rates.

Fields:
- hsn_id (PK)
- hsn_code
- description
- default_gst_rate
- effective_from
- effective_to

## TABLE 27: sac_master
Purpose:
SAC codes for services and default GST rates.

Fields:
- sac_id (PK)
- sac_code
- description
- default_gst_rate
- effective_from
- effective_to

## TABLE 28: items
Purpose:
Physical products catalog and inventory-related metadata.

Examples:
- Basketball → inventory_enabled: YES
- Football   → YES
- Cricket Bat→ YES
- Freight Charge → NO
- Installation → NO

Fields:
- item_id (PK)
- company_id (FK)
- item_code
- item_name
- category_id (FK)
- brand_id (FK)
- unit_id (FK)
- hsn_id (FK)
- barcode
- weight
- minimum_stock
- reorder_level
- inventory_enabled
- gst_rate_override
- description
- status
- created_at
- updated_at

## TABLE 29: services
Purpose:
Service catalog and tax metadata.

Examples:
- Installation
- Training
- Repair
- Freight
- Consultation

Fields:
- service_id (PK)
- company_id (FK)
- service_code
- service_name
- sac_id (FK)
- default_gst_rate
- description
- status

## TABLE 30: price_lists
Purpose:
Named price lists for pricing strategies.

Examples:
- Retail
- Dealer
- Distributor
- School
- Tender
- Online
- VIP Customer

Fields:
- price_list_id (PK)
- company_id (FK)
- price_list_name
- description
- status

## TABLE 31: item_prices
Purpose:
Item prices per price list with validity windows.

Examples:
- Basketball — Retail ₹800, Dealer ₹700, School ₹650, Tender ₹620

Fields:
- price_id (PK)
- item_id (FK)
- price_list_id (FK)
- cost_price
- selling_price
- mrp
- effective_from
- effective_to

## TABLE 32: customer_specific_pricing
Purpose:
Overrides selling price for a specific customer/party.

Examples:
- ABC Sports — special pricing

Fields:
- customer_price_id (PK)
- party_id (FK)
- item_id (FK)
- selling_price
- effective_from
- effective_to

--

INVENTORY SECTION

Inventory is optional and controlled via business_settings.inventory_enabled.

## TABLE 33: warehouses
Purpose:
Stores warehouses/locations for stock.

Examples:
- Main Warehouse
- Store
- Transit
- Branch

Fields:
- warehouse_id (PK)
- company_id (FK)
- warehouse_code
- warehouse_name
- address
- status

## TABLE 34: stock_movement_types
Purpose:
Defines movement categories used in stock ledger.

Examples:
- Opening Stock
- Purchase
- Sale
- Dispatch
- Return
- Adjustment
- Transfer
- Damage
- Physical Verification

Fields:
- movement_type_id (PK)
- movement_name

## TABLE 35: stock_ledger
Purpose:
Primary inventory movements ledger. Never store stock directly; compute current stock from movements.

Examples:
- Purchase +50
- Dispatch -10
- Return +2

Fields:
- stock_ledger_id (PK)
- company_id (FK)
- warehouse_id (FK)
- item_id (FK)
- movement_type_id (FK)
- reference_type
- reference_id
- qty_in
- qty_out
- balance_after
- remarks
- created_at

## TABLE 36: opening_stock
Purpose:
Capture opening balances when inventory is enabled later.

Example (01-Apr-2027): Basketball = 100, Football = 50

Fields:
- opening_stock_id (PK)
- company_id (FK)
- warehouse_id (FK)
- item_id (FK)
- opening_qty
- effective_date

## TABLE 37: stock_transfers
Purpose:
Record transfers between warehouses.

Fields:
- transfer_id (PK)
- company_id (FK)
- from_warehouse_id
- to_warehouse_id
- transfer_date
- status

## TABLE 38: stock_transfer_items
Purpose:
Items included in a stock transfer.

Fields:
- transfer_item_id (PK)
- transfer_id (FK)
- item_id (FK)
- qty

## TABLE 39: inventory_alerts
Purpose:
Auto-generated alerts related to inventory levels and issues.

Examples:
- Negative Stock
- Below Reorder Level
- No Stock
- High Dead Stock

Fields:
- alert_id (PK)
- company_id (FK)
- item_id (FK)
- warehouse_id (FK)
- alert_type
- message
- status
- created_at

--

SMART PROCUREMENT SUPPORT

Future Purchase screen can create PO from: Manual, Negative Stock, Low Stock, Sales Order, Quotation — relationships exist to support this.

RELATIONSHIP MAP
- Categories
    - Items
        - Brand
        - Unit
        - HSN
        - Pricing
        - Inventory
- Services
    - SAC
- Warehouses
    - Stock Ledger
        - Stock Movements

## Future Ready Features
- Batch Tracking
- Serial Number Tracking
- Manufacturing
- BOM (Bill of Materials)
- Expiry Tracking