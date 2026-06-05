const pool = require("../config/db");

exports.getAllAddresses = async () => {
    const result = await pool.query(`
        SELECT *
        FROM party_addresses
        ORDER BY address_id DESC
    `);

    return result.rows;
};

exports.getAddressById = async (id) => {
    const result = await pool.query(`
        SELECT *
        FROM party_addresses
        WHERE address_id = $1
    `, [id]);

    return result.rows[0];
};

exports.createAddress = async (data) => {

    const {
        party_id,
        address_type,
        address_line1,
        address_line2,
        city,
        district,
        state,
        country,
        pincode,
        latitude,
        longitude,
        is_default
    } = data;

    const result = await pool.query(`
        INSERT INTO party_addresses
        (
            party_id,
            address_type,
            address_line1,
            address_line2,
            city,
            district,
            state,
            country,
            pincode,
            latitude,
            longitude,
            is_default
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
        )
        RETURNING *
    `,
    [
        party_id,
        address_type,
        address_line1,
        address_line2,
        city,
        district,
        state,
        country,
        pincode,
        latitude,
        longitude,
        is_default
    ]);

    return result.rows[0];
};

exports.updateAddress = async (id, data) => {

    const {
        address_type,
        address_line1,
        address_line2,
        city,
        district,
        state,
        country,
        pincode,
        latitude,
        longitude,
        is_default
    } = data;

    const result = await pool.query(`
        UPDATE party_addresses
        SET
            address_type=$1,
            address_line1=$2,
            address_line2=$3,
            city=$4,
            district=$5,
            state=$6,
            country=$7,
            pincode=$8,
            latitude=$9,
            longitude=$10,
            is_default=$11
        WHERE address_id=$12
        RETURNING *
    `,
    [
        address_type,
        address_line1,
        address_line2,
        city,
        district,
        state,
        country,
        pincode,
        latitude,
        longitude,
        is_default,
        id
    ]);

    return result.rows[0];
};

exports.deleteAddress = async (id) => {

    const result = await pool.query(`
        DELETE FROM party_addresses
        WHERE address_id=$1
        RETURNING *
    `,[id]);

    return result.rows[0];
};