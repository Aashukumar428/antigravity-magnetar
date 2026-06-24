const pool = require("../config/db");

exports.getAllItems = async () => {

    const result = await pool.query(`
        SELECT
            i.*,
            c.category_name,
            b.brand_name,
            u.unit_short_name,
            h.hsn_code
        FROM items i

        LEFT JOIN categories c
        ON i.category_id = c.category_id

        LEFT JOIN brands b
        ON i.brand_id = b.brand_id

        LEFT JOIN units u
        ON i.unit_id = u.unit_id

        LEFT JOIN hsn_master h
        ON i.hsn_id = h.hsn_id

        ORDER BY i.item_id
    `);

    return result.rows;
};

exports.createItem = async (data) => {

    const {
        company_id,
        item_code,
        sku,
        item_type,
        tax_category,
        lifecycle_status,
        item_name,
        category_id,
        brand_id,
        unit_id,
        hsn_id,
        barcode,
        weight,
        minimum_stock,
        reorder_level,
        inventory_enabled,
        gst_rate_override,
        description
    } = data;

    const result = await pool.query(`
        INSERT INTO items
        (
            company_id,
            item_code,
            sku,
            item_type,
            tax_category,
            lifecycle_status,
            item_name,
            category_id,
            brand_id,
            unit_id,
            hsn_id,
            barcode,
            weight,
            minimum_stock,
            reorder_level,
            inventory_enabled,
            gst_rate_override,
            description
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18
        )
        RETURNING *
    `,
    [
        company_id,
        item_code,
        sku,
        item_type,
        tax_category,
        lifecycle_status,
        item_name,
        category_id,
        brand_id,
        unit_id,
        hsn_id,
        barcode,
        weight,
        minimum_stock,
        reorder_level,
        inventory_enabled,
        gst_rate_override,
        description
    ]);

    return result.rows[0];
};

exports.updateItem = async (id, data) => {

    const {
        item_code,
        sku,
        item_type,
        tax_category,
        lifecycle_status,
        item_name,
        category_id,
        brand_id,
        unit_id,
        hsn_id,
        barcode,
        weight,
        minimum_stock,
        reorder_level,
        inventory_enabled,
        gst_rate_override,
        description
    } = data;

    const result = await pool.query(`
        UPDATE items
        SET
            item_code = $1,
            sku = $2,
            item_type = $3,
            tax_category = $4,
            lifecycle_status = $5,
            item_name = $6,
            category_id = $7,
            brand_id = $8,
            unit_id = $9,
            hsn_id = $10,
            barcode = $11,
            weight = $12,
            minimum_stock = $13,
            reorder_level = $14,
            inventory_enabled = $15,
            gst_rate_override = $16,
            description = $17,
            updated_at = CURRENT_TIMESTAMP
        WHERE item_id = $18
        RETURNING *
    `,
    [
        item_code,
        sku,
        item_type,
        tax_category,
        lifecycle_status,
        item_name,
        category_id,
        brand_id,
        unit_id,
        hsn_id,
        barcode,
        weight,
        minimum_stock,
        reorder_level,
        inventory_enabled,
        gst_rate_override,
        description,
        id
    ]);

    return result.rows[0];
};

exports.deleteItem = async (id) => {

    const result = await pool.query(`
        DELETE FROM items
        WHERE item_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};

exports.getItemById = async (id) => {

    const result = await pool.query(
    `
    SELECT
        i.*,
        c.category_name,
        b.brand_name,
        u.unit_short_name,
        h.hsn_code
    FROM items i

    LEFT JOIN categories c
    ON i.category_id = c.category_id

    LEFT JOIN brands b
    ON i.brand_id = b.brand_id

    LEFT JOIN units u
    ON i.unit_id = u.unit_id

    LEFT JOIN hsn_master h
    ON i.hsn_id = h.hsn_id

    WHERE i.item_id = $1
    `,
    [id]
    );

    return result.rows[0];
};

exports.getItemFilters = async () => {

    const categories = await pool.query(`
        SELECT
            category_id,
            category_name
        FROM categories
        WHERE status = 'ACTIVE'
        ORDER BY category_name
    `);

    const brands = await pool.query(`
        SELECT
            brand_id,
            brand_name
        FROM brands
        WHERE status = 'ACTIVE'
        ORDER BY brand_name
    `);

    const units = await pool.query(`
        SELECT
            unit_id,
            unit_name,
            unit_short_name
        FROM units
        ORDER BY unit_name
    `);

    return {
        categories: categories.rows,
        brands: brands.rows,
        units: units.rows,
        gstRates: [5, 12, 18, 28]
    };
};

exports.getItemKpis = async () => {

    const result = await pool.query(`
        SELECT

            COUNT(*) AS total_items,

            COUNT(*)
            FILTER(
                WHERE status='ACTIVE'
            ) AS active_items,

            COUNT(*)
            FILTER(
                WHERE item_type='GOODS'
            ) AS goods_count,

            COUNT(*)
            FILTER(
                WHERE item_type='SERVICE'
            ) AS service_count,

            COUNT(*)
            FILTER(
                WHERE inventory_enabled=true
            ) AS inventory_enabled_count

        FROM items
    `);

    return result.rows[0];
};