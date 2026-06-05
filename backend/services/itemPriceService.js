const pool = require("../config/db");

exports.getAllItemPrices = async () => {

    const result = await pool.query(`
        SELECT *
        FROM item_prices
        ORDER BY price_id
    `);

    return result.rows;
};

exports.createItemPrice = async (data) => {

    const {
        item_id,
        price_list_id,
        cost_price,
        selling_price,
        mrp,
        effective_from,
        effective_to
    } = data;

    const result = await pool.query(`
        INSERT INTO item_prices
        (
            item_id,
            price_list_id,
            cost_price,
            selling_price,
            mrp,
            effective_from,
            effective_to
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *
    `,
    [
        item_id,
        price_list_id,
        cost_price,
        selling_price,
        mrp,
        effective_from,
        effective_to
    ]);

    return result.rows[0];
};

exports.updateItemPrice = async (
    id,
    data
) => {

    const {
        cost_price,
        selling_price,
        mrp,
        effective_from,
        effective_to
    } = data;

    const result = await pool.query(`
        UPDATE item_prices
        SET
            cost_price = $1,
            selling_price = $2,
            mrp = $3,
            effective_from = $4,
            effective_to = $5
        WHERE price_id = $6
        RETURNING *
    `,
    [
        cost_price,
        selling_price,
        mrp,
        effective_from,
        effective_to,
        id
    ]);

    return result.rows[0];
};

exports.deleteItemPrice = async (id) => {

    const result = await pool.query(`
        DELETE FROM item_prices
        WHERE price_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};