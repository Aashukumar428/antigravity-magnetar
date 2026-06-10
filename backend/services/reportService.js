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

exports.getCustomerStatement = async (partyId) => {

    const result =
    await pool.query(
    `
    SELECT
        l.ledger_id,
        l.entry_date,
        l.transaction_type,
        l.transaction_id,

        t.transaction_no,

        l.debit,
        l.credit,
        l.balance

    FROM ledgers l

    LEFT JOIN transactions t
    ON t.transaction_id = l.transaction_id

    WHERE l.party_id = $1

    ORDER BY l.ledger_id
    `,
    [partyId]
    );

    return result.rows;
};

exports.getAgingReport = async () => {

    const result =
    await pool.query(
    `
    SELECT

        p.party_id,
        p.party_name,

        SUM(
            CASE
                WHEN CURRENT_DATE - i.invoice_date <= 30
                THEN i.balance_due
                ELSE 0
            END
        ) AS current_0_30,

        SUM(
            CASE
                WHEN CURRENT_DATE - i.invoice_date
                     BETWEEN 31 AND 60
                THEN i.balance_due
                ELSE 0
            END
        ) AS days_31_60,

        SUM(
            CASE
                WHEN CURRENT_DATE - i.invoice_date
                     BETWEEN 61 AND 90
                THEN i.balance_due
                ELSE 0
            END
        ) AS days_61_90,

        SUM(
            CASE
                WHEN CURRENT_DATE - i.invoice_date > 90
                THEN i.balance_due
                ELSE 0
            END
        ) AS days_90_plus,

        SUM(i.balance_due)
        AS total_outstanding

    FROM invoices i

    JOIN parties p
    ON p.party_id = i.party_id

    WHERE i.balance_due > 0

    GROUP BY
        p.party_id,
        p.party_name

    ORDER BY
        total_outstanding DESC
    `
    );

    return result.rows;
};