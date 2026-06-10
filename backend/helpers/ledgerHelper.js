async function createLedgerEntry(
    client,
    companyId,
    partyId,
    transactionType,
    transactionId,
    debit,
    credit
){

    const previousLedger =
    await client.query(
    `
    SELECT balance
    FROM ledgers
    WHERE party_id = $1
    ORDER BY ledger_id DESC
    LIMIT 1
    `,
    [partyId]
    );

    const previousBalance =
    previousLedger.rows.length
    ?
    Number(
        previousLedger.rows[0].balance
    )
    :
    0;

    const newBalance =
    previousBalance
    +
    Number(debit || 0)
    -
    Number(credit || 0);

    await client.query(
    `
    INSERT INTO ledgers
    (
        company_id,
        party_id,
        transaction_type,
        transaction_id,
        debit,
        credit,
        balance
    )
    VALUES
    (
        $1,$2,$3,$4,$5,$6,$7
    )
    `,
    [
        companyId,
        partyId,
        transactionType,
        transactionId,
        debit,
        credit,
        newBalance
    ]
    );
}

module.exports = {
    createLedgerEntry
};