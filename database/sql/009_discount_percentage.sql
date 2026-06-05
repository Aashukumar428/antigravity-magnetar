ALTER TABLE quotation_items
ADD COLUMN discount_percentage NUMERIC(10,2);

ALTER TABLE quotation_items
ADD COLUMN line_total_before_discount NUMERIC(18,2);

ALTER TABLE quotation_items
ADD COLUMN line_total_after_discount NUMERIC(18,2);x
