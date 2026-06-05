const pool = require("../config/db");

exports.getAllSac = async () => {

    const result = await pool.query(`
        SELECT *
        FROM sac_master
        ORDER BY sac_code
    `);

    return result.rows;
};

exports.createSac = async (data) => {

    const {
        sac_code,
        description,
        default_gst_rate
    } = data;

    const result = await pool.query(`
        INSERT INTO sac_master
        (
            sac_code,
            description,
            default_gst_rate
        )
        VALUES
        ($1,$2,$3)
        RETURNING *
    `,
    [
        sac_code,
        description,
        default_gst_rate
    ]);

    return result.rows[0];
};

exports.updateSac = async (
    id,
    data
) => {

    const {
        sac_code,
        description,
        default_gst_rate
    } = data;

    const result = await pool.query(`
        UPDATE sac_master
        SET
            sac_code=$1,
            description=$2,
            default_gst_rate=$3
        WHERE sac_id=$4
        RETURNING *
    `,
    [
        sac_code,
        description,
        default_gst_rate,
        id
    ]);

    return result.rows[0];
};

exports.deleteSac = async (id) => {

    const result = await pool.query(`
        DELETE FROM sac_master
        WHERE sac_id=$1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};