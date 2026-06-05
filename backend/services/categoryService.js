const pool = require("../config/db");

exports.getAllCategories = async () => {

    const result = await pool.query(`
        SELECT *
        FROM categories
        ORDER BY category_id
    `);

    return result.rows;
};

exports.createCategory = async (data) => {

    const {
        company_id,
        parent_category_id,
        category_code,
        category_name,
        description
    } = data;

    const result = await pool.query(`
        INSERT INTO categories
        (
            company_id,
            parent_category_id,
            category_code,
            category_name,
            description
        )
        VALUES
        ($1,$2,$3,$4,$5)
        RETURNING *
    `,
    [
        company_id,
        parent_category_id,
        category_code,
        category_name,
        description
    ]);

    return result.rows[0];
};

exports.updateCategory = async (
    id,
    data
) => {

    const {
        parent_category_id,
        category_code,
        category_name,
        description
    } = data;

    const result = await pool.query(`
        UPDATE categories
        SET
            parent_category_id=$1,
            category_code=$2,
            category_name=$3,
            description=$4
        WHERE category_id=$5
        RETURNING *
    `,
    [
        parent_category_id,
        category_code,
        category_name,
        description,
        id
    ]);

    return result.rows[0];
};

exports.deleteCategory = async (id) => {

    const result = await pool.query(`
        DELETE FROM categories
        WHERE category_id=$1
        RETURNING *
    `,[id]);

    return result.rows[0];
};