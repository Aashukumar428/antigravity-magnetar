const pool = require("../config/db");

exports.getAllPriceLists = async () => {

    const result = await pool.query(`
        SELECT *
        FROM price_lists
        ORDER BY price_list_id
    `);

    return result.rows;
};

exports.createPriceList = async (data) => {

    const {
        company_id,
        price_list_name,
        description
    } = data;

    const result = await pool.query(`
        INSERT INTO price_lists
        (
            company_id,
            price_list_name,
            description
        )
        VALUES
        ($1,$2,$3)
        RETURNING *
    `,
    [
        company_id,
        price_list_name,
        description
    ]);

    return result.rows[0];
};

exports.updatePriceList = async (
    id,
    data
) => {

    const {
        price_list_name,
        description,
        status
    } = data;

    const result = await pool.query(`
        UPDATE price_lists
        SET
            price_list_name = $1,
            description = $2,
            status = $3
        WHERE price_list_id = $4
        RETURNING *
    `,
    [
        price_list_name,
        description,
        status,
        id
    ]);

    return result.rows[0];
};

exports.deletePriceList = async (id) => {

    const result = await pool.query(`
        DELETE FROM price_lists
        WHERE price_list_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};