const pool = require("../config/db");

exports.getAllContacts = async () => {
    const result = await pool.query(`
        SELECT *
        FROM party_contacts
        ORDER BY contact_id DESC
    `);

    return result.rows;
};

exports.getContactById = async (id) => {
    const result = await pool.query(`
        SELECT *
        FROM party_contacts
        WHERE contact_id = $1
    `, [id]);

    return result.rows[0];
};

exports.createContact = async (data) => {

    const {
        party_id,
        contact_name,
        designation,
        department,
        mobile,
        whatsapp,
        email,
        is_primary
    } = data;

    const result = await pool.query(`
        INSERT INTO party_contacts
        (
            party_id,
            contact_name,
            designation,
            department,
            mobile,
            whatsapp,
            email,
            is_primary
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *
    `,
    [
        party_id,
        contact_name,
        designation,
        department,
        mobile,
        whatsapp,
        email,
        is_primary
    ]);

    return result.rows[0];
};

exports.updateContact = async (id, data) => {

    const {
        contact_name,
        designation,
        department,
        mobile,
        whatsapp,
        email,
        is_primary
    } = data;

    const result = await pool.query(`
        UPDATE party_contacts
        SET
            contact_name=$1,
            designation=$2,
            department=$3,
            mobile=$4,
            whatsapp=$5,
            email=$6,
            is_primary=$7
        WHERE contact_id=$8
        RETURNING *
    `,
    [
        contact_name,
        designation,
        department,
        mobile,
        whatsapp,
        email,
        is_primary,
        id
    ]);

    return result.rows[0];
};

exports.deleteContact = async (id) => {
    const result = await pool.query(`
        DELETE FROM party_contacts
        WHERE contact_id = $1
        RETURNING *
    `, [id]);

    return result.rows[0];
};