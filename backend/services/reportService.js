const pool =
require("../config/db");

exports.getOutstandingReport =
async () => {

    const result =
    await pool.query(
    `
    SELECT

        p.party_id,

        p.party_name,

        COUNT(i.invoice_id)
        AS invoice_count,

        COALESCE(
            SUM(i.balance_due),
            0
        ) AS total_outstanding

    FROM parties p

    LEFT JOIN invoices i
    ON p.party_id = i.party_id

    WHERE
        i.balance_due > 0

    GROUP BY
        p.party_id,
        p.party_name

    ORDER BY
        total_outstanding DESC
    `
    );

    return result.rows;
};