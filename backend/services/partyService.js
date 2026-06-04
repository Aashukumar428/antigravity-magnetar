const pool = require("../config/db");

exports.getAllParties = async () => {
    const result = await pool.query(`
        SELECT *
        FROM parties
        ORDER BY party_id DESC
    `);

    return result.rows;
};

exports.getPartyById = async (id) => {
    const result = await pool.query(`
        SELECT *
        FROM parties
        WHERE party_id = $1
    `, [id]);

    return result.rows[0];
};

exports.createParty = async (partyData) => {

    const {
        company_id,
        party_code,
        party_name,
        legal_name
    } = partyData;

    const result = await pool.query(`
        INSERT INTO parties
        (
            company_id,
            party_code,
            party_name,
            legal_name
        )
        VALUES
        (
            $1,$2,$3,$4
        )
        RETURNING *
    `,
    [
        company_id,
        party_code,
        party_name,
        legal_name
    ]);

    return result.rows[0];
};

exports.updateParty = async (id, partyData) => {

    const {
        party_name,
        legal_name
    } = partyData;

    const result = await pool.query(`
        UPDATE parties
        SET
            party_name = $1,
            legal_name = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE party_id = $3
        RETURNING *
    `,
    [
        party_name,
        legal_name,
        id
    ]);

    return result.rows[0];
};

exports.deactivateParty = async (id) => {

    const result = await pool.query(`
        UPDATE parties
        SET party_status = 'INACTIVE'
        WHERE party_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};