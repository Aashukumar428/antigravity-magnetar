const pool = require("../config/db");

exports.getAllCustomerPrices = async () => {

    const result = await pool.query(`
        SELECT *
        FROM customer_specific_pricing
        ORDER BY customer_price_id
    `);

    return result.rows;
};

exports.createCustomerPrice = async (data) => {

    const {
        party_id,
        item_id,
        selling_price,
        effective_from,
        effective_to
    } = data;

    const result = await pool.query(`
        INSERT INTO customer_specific_pricing
        (
            party_id,
            item_id,
            selling_price,
            effective_from,
            effective_to
        )
        VALUES
        ($1,$2,$3,$4,$5)
        RETURNING *
    `,
    [
        party_id,
        item_id,
        selling_price,
        effective_from,
        effective_to
    ]);

    return result.rows[0];
};

exports.updateCustomerPrice = async (
    id,
    data
) => {

    const {
        party_id,
        item_id,
        selling_price,
        effective_from,
        effective_to
    } = data;

    const result = await pool.query(`
        UPDATE customer_specific_pricing
        SET
            party_id = $1,
            item_id = $2,
            selling_price = $3,
            effective_from = $4,
            effective_to = $5
        WHERE customer_price_id = $6
        RETURNING *
    `,
    [
        party_id,
        item_id,
        selling_price,
        effective_from,
        effective_to,
        id
    ]);

    return result.rows[0];
};

exports.deleteCustomerPrice = async (id) => {

    const result = await pool.query(`
        DELETE FROM customer_specific_pricing
        WHERE customer_price_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};