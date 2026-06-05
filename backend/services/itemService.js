const pool = require("../config/db");

exports.getAllItems = async () => {

    const result = await pool.query(`
        SELECT *
        FROM items
        ORDER BY item_id
    `);

    return result.rows;
};

exports.createItem = async (data) => {

    const {
        company_id,
        item_code,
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
            $1,$2,$3,$4,$5,$6,$7,
            $8,$9,$10,$11,$12,$13,$14
        )
        RETURNING *
    `,
    [
        company_id,
        item_code,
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
            item_name = $2,
            category_id = $3,
            brand_id = $4,
            unit_id = $5,
            hsn_id = $6,
            barcode = $7,
            weight = $8,
            minimum_stock = $9,
            reorder_level = $10,
            inventory_enabled = $11,
            gst_rate_override = $12,
            description = $13,
            updated_at = CURRENT_TIMESTAMP
        WHERE item_id = $14
        RETURNING *
    `,
    [
        item_code,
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