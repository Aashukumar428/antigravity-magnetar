const pool = require("../config/db");

exports.getAllBrands = async () => {

    const result = await pool.query(`
        SELECT *
        FROM brands
        ORDER BY brand_id
    `);

    return result.rows;
};

exports.createBrand = async (data) => {

    const {
        company_id,
        brand_code,
        brand_name,
        description
    } = data;

    const result = await pool.query(`
        INSERT INTO brands
        (
            company_id,
            brand_code,
            brand_name,
            description
        )
        VALUES
        ($1,$2,$3,$4)
        RETURNING *
    `,
    [
        company_id,
        brand_code,
        brand_name,
        description
    ]);

    return result.rows[0];
};

exports.updateBrand = async (
    id,
    data
) => {

    const {
        brand_code,
        brand_name,
        description
    } = data;

    const result = await pool.query(`
        UPDATE brands
        SET
            brand_code = $1,
            brand_name = $2,
            description = $3
        WHERE brand_id = $4
        RETURNING *
    `,
    [
        brand_code,
        brand_name,
        description,
        id
    ]);

    return result.rows[0];
};

exports.deleteBrand = async (id) => {

    const result = await pool.query(`
        DELETE FROM brands
        WHERE brand_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};