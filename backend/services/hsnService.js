const pool = require("../config/db");

exports.getAllHsn = async () => {

    const result = await pool.query(`
        SELECT *
        FROM hsn_master
        ORDER BY hsn_code
    `);

    return result.rows;
};

exports.createHsn = async (data) => {

    const {
        hsn_code,
        description,
        default_gst_rate
    } = data;

    const result = await pool.query(`
        INSERT INTO hsn_master
        (
            hsn_code,
            description,
            default_gst_rate
        )
        VALUES
        ($1,$2,$3)
        RETURNING *
    `,
    [
        hsn_code,
        description,
        default_gst_rate
    ]);

    return result.rows[0];
};

exports.updateHsn = async (
    id,
    data
) => {

    const {
        hsn_code,
        description,
        default_gst_rate
    } = data;

    const result = await pool.query(`
        UPDATE hsn_master
        SET
            hsn_code=$1,
            description=$2,
            default_gst_rate=$3
        WHERE hsn_id=$4
        RETURNING *
    `,
    [
        hsn_code,
        description,
        default_gst_rate,
        id
    ]);

    return result.rows[0];
};

exports.deleteHsn = async (id) => {

    const result = await pool.query(`
        DELETE FROM hsn_master
        WHERE hsn_id=$1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};