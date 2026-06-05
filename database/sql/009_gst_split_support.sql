ALTER TABLE quotation_items
ADD COLUMN cgst_rate NUMERIC(5,2);

ALTER TABLE quotation_items
ADD COLUMN sgst_rate NUMERIC(5,2);

ALTER TABLE quotation_items
ADD COLUMN igst_rate NUMERIC(5,2);

ALTER TABLE quotation_items
ADD COLUMN cgst_amount NUMERIC(18,2);

ALTER TABLE quotation_items
ADD COLUMN sgst_amount NUMERIC(18,2);

ALTER TABLE quotation_items
ADD COLUMN igst_amount NUMERIC(18,2);
