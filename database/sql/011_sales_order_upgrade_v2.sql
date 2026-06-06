ALTER TABLE sales_orders
ADD COLUMN discount NUMERIC(18,2) DEFAULT 0;

ALTER TABLE sales_orders
ADD COLUMN round_off NUMERIC(18,2) DEFAULT 0;

ALTER TABLE sales_orders
ADD COLUMN amount_in_words TEXT;

ALTER TABLE sales_orders
ADD COLUMN gst_mode VARCHAR(50);

ALTER TABLE sales_orders
ADD COLUMN gst_display_mode VARCHAR(50);



ALTER TABLE sales_orders
ADD COLUMN customer_name_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_legal_name_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_address_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_city_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_state_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_state_code_snapshot VARCHAR(10);

ALTER TABLE sales_orders
ADD COLUMN customer_pincode_snapshot VARCHAR(20);

ALTER TABLE sales_orders
ADD COLUMN customer_gstin_snapshot VARCHAR(30);

ALTER TABLE sales_orders
ADD COLUMN customer_contact_snapshot TEXT;

ALTER TABLE sales_orders
ADD COLUMN customer_mobile_snapshot VARCHAR(30);

ALTER TABLE sales_orders
ADD COLUMN customer_email_snapshot TEXT;



ALTER TABLE sales_order_items
ADD COLUMN taxable_amount NUMERIC(18,2);

ALTER TABLE sales_order_items
ADD COLUMN cgst_rate NUMERIC(5,2);

ALTER TABLE sales_order_items
ADD COLUMN sgst_rate NUMERIC(5,2);

ALTER TABLE sales_order_items
ADD COLUMN igst_rate NUMERIC(5,2);

ALTER TABLE sales_order_items
ADD COLUMN cgst_amount NUMERIC(18,2);

ALTER TABLE sales_order_items
ADD COLUMN sgst_amount NUMERIC(18,2);

ALTER TABLE sales_order_items
ADD COLUMN igst_amount NUMERIC(18,2);

ALTER TABLE sales_order_items
ADD COLUMN is_gst_inclusive BOOLEAN DEFAULT false;

ALTER TABLE sales_order_items
ADD COLUMN item_name_snapshot TEXT;

ALTER TABLE sales_order_items
ADD COLUMN hsn_code_snapshot VARCHAR(50);

ALTER TABLE sales_order_items
ADD COLUMN unit_snapshot VARCHAR(50);

ALTER TABLE sales_order_items
ADD COLUMN mrp_snapshot NUMERIC(18,2);