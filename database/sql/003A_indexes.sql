-- ==========================================
-- MAGNETAR ERP
-- PERFORMANCE INDEXES V1
-- ==========================================

CREATE INDEX idx_parties_company
ON parties(company_id);

CREATE INDEX idx_items_company
ON items(company_id);

CREATE INDEX idx_items_name
ON items(item_name);

CREATE INDEX idx_party_name
ON parties(party_name);

CREATE INDEX idx_search_entity
ON search_index(entity_type, entity_id);

CREATE INDEX idx_stock_item
ON stock_ledger(item_id);

CREATE INDEX idx_stock_warehouse
ON stock_ledger(warehouse_id);

CREATE INDEX idx_ledgers_party
ON ledgers(party_id);

CREATE INDEX idx_activity_company
ON activity_logs(company_id);

CREATE INDEX idx_file_storage_record
ON file_storage(linked_record_type, linked_record_id);