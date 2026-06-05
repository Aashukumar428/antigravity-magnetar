const pool = require("../config/db");

exports.getAllGstProfiles = async () => {

    const result = await pool.query(`
        SELECT *
        FROM party_gst_profiles
        ORDER BY gst_profile_id DESC
    `);

    return result.rows;
};

exports.getGstProfileById = async (id) => {

    const result = await pool.query(`
        SELECT *
        FROM party_gst_profiles
        WHERE gst_profile_id = $1
    `,[id]);

    return result.rows[0];
};

exports.createGstProfile = async (data) => {

    const {
        party_id,
        gstin,
        state,
        state_code,
        registration_type,
        is_default
    } = data;

    const result = await pool.query(`
        INSERT INTO party_gst_profiles
        (
            party_id,
            gstin,
            state,
            state_code,
            registration_type,
            is_default
        )
        VALUES
        ($1,$2,$3,$4,$5,$6)
        RETURNING *
    `,
    [
        party_id,
        gstin,
        state,
        state_code,
        registration_type,
        is_default
    ]);

    return result.rows[0];
};

exports.updateGstProfile = async (id,data) => {

    const {
        gstin,
        state,
        state_code,
        registration_type,
        is_default
    } = data;

    const result = await pool.query(`
        UPDATE party_gst_profiles
        SET
            gstin=$1,
            state=$2,
            state_code=$3,
            registration_type=$4,
            is_default=$5
        WHERE gst_profile_id=$6
        RETURNING *
    `,
    [
        gstin,
        state,
        state_code,
        registration_type,
        is_default,
        id
    ]);

    return result.rows[0];
};

exports.deleteGstProfile = async (id) => {

    const result = await pool.query(`
        DELETE FROM party_gst_profiles
        WHERE gst_profile_id=$1
        RETURNING *
    `,[id]);

    return result.rows[0];
};