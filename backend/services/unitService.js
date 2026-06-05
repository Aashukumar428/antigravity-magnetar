const pool = require("../config/db");

exports.getAllUnits = async () => {

    const result = await pool.query(`
        SELECT *
        FROM units
        ORDER BY unit_id DESC
    `);

    return result.rows;
};

exports.getUnitById = async (id) => {

    const result = await pool.query(`
        SELECT *
        FROM units
        WHERE unit_id = $1
    `,[id]);

    return result.rows[0];
};

exports.createUnit = async (data) => {

    const {
        company_id,
        unit_name,
        unit_short_name,
        decimal_allowed
    } = data;

    const result = await pool.query(`
        INSERT INTO units
        (
            company_id,
            unit_name,
            unit_short_name,
            decimal_allowed
        )
        VALUES
        ($1,$2,$3,$4)
        RETURNING *
    `,
    [
        company_id,
        unit_name,
        unit_short_name,
        decimal_allowed
    ]);

    return result.rows[0];
};

exports.updateUnit = async (id,data) => {

    const {
        unit_name,
        unit_short_name,
        decimal_allowed
    } = data;

    const result = await pool.query(`
        UPDATE units
        SET
            unit_name=$1,
            unit_short_name=$2,
            decimal_allowed=$3
        WHERE unit_id=$4
        RETURNING *
    `,
    [
        unit_name,
        unit_short_name,
        decimal_allowed,
        id
    ]);

    return result.rows[0];
};

exports.deleteUnit = async (id) => {

    const result = await pool.query(`
        DELETE FROM units
        WHERE unit_id=$1
        RETURNING *
    `,[id]);

    return result.rows[0];
};