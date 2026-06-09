const pool = require("../config/db");

const { generateNumber } =
require("../helpers/numberSeries");

exports.getAllPayments =
async () => {

    const result =
    await pool.query(
    `
    SELECT *
    FROM payments
    ORDER BY payment_id DESC
    `
    );

    return result.rows;
};

exports.getPaymentById =
async (id) => {

    const payment =
    await pool.query(
    `
    SELECT *
    FROM payments
    WHERE payment_id = $1
    `,
    [id]
    );

    const allocations =
    await pool.query(
    `
    SELECT *
    FROM payment_allocations
    WHERE payment_id = $1
    `,
    [id]
    );

    return {
        payment:
        payment.rows[0],

        allocations:
        allocations.rows
    };
};

const createLedgerEntry =
async (
    client,
    companyId,
    partyId,
    transactionType,
    transactionId,
    debit,
    credit
) => {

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
        ? Number(
            previousLedger.rows[0]
            .balance
        )
        : 0;

    const newBalance =
    previousBalance +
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
};

exports.createPayment =
async (data) => {

    const client =
    await pool.connect();

    try {

        await client.query(
            "BEGIN"
        );

        const {
            company_id,
            party_id,
            payment_date,
            payment_mode,
            amount_received,
            reference_number,
            remarks,
            invoice_ids = []
        } = data;

        // ========== VALIDATION FIRST (no inserts yet) ==========
        let remainingAmount =
        Number(amount_received);

        let invoices = [];

        if(invoice_ids.length){

            const invoiceResult =
            await client.query(
            `
            SELECT *
            FROM invoices
            WHERE invoice_id = ANY($1)
            ORDER BY invoice_id
            `,
            [invoice_ids]
            );

            invoices =
            invoiceResult.rows;

            const payableInvoices =
            invoices.filter(
            invoice =>
            Number(invoice.balance_due) > 0
            );

            if(
                payableInvoices.length === 0
            ){
                throw new Error(
                    "Selected invoices are already fully paid"
                );
            }

            invoices =
            payableInvoices;

        }
        else{

            const invoiceResult =
            await client.query(
            `
            SELECT *
            FROM invoices
            WHERE party_id = $1
            AND balance_due > 0
            ORDER BY invoice_date
            `,
            [party_id]
            );

            // ✅ FIX 1: Agar customer ke paas koi pending invoice nahi hai
            if(invoiceResult.rows.length === 0){
                throw new Error(
                    "No pending invoices found for this customer"
                );
            }

            invoices =
            invoiceResult.rows;
        }

        // ✅ FIX 2: Overpayment rokna
        const totalDue =
        invoices.reduce(
            (sum, inv) =>
            sum + Number(inv.balance_due),
            0
        );

        if(remainingAmount > totalDue){
            throw new Error(
                `Payment amount (${amount_received}) exceeds total outstanding (${totalDue})`
            );
        }

        // ========== NOW DO INSERTS ==========
        const paymentNumber =
        await generateNumber(
            company_id,
            "PAYMENT"
        );

        const transactionResult =
        await client.query(
        `
        INSERT INTO transactions
        (
            company_id,
            transaction_no,
            transaction_type,
            party_id,
            transaction_date,
            status,
            remarks
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7
        )
        RETURNING *
        `,
        [
            company_id,
            paymentNumber,
            "PAYMENT",
            party_id,
            payment_date,
            "COMPLETED",
            remarks
        ]
        );

        const transactionId =
        transactionResult.rows[0]
        .transaction_id;

        const paymentResult =
        await client.query(
        `
        INSERT INTO payments
        (
            transaction_id,
            party_id,
            payment_date,
            payment_mode,
            amount_received,
            reference_number,
            remarks
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7
        )
        RETURNING *
        `,
        [
            transactionId,
            party_id,
            payment_date,
            payment_mode,
            amount_received,
            reference_number,
            remarks
        ]
        );

        const paymentId =
        paymentResult.rows[0]
        .payment_id;

        // ========== ALLOCATIONS ==========
        for(const invoice of invoices){

            if(remainingAmount <= 0) break;

            if(
                Number(invoice.balance_due) <= 0
            ){
                continue;
            }

            const allocatedAmount =
            Math.min(
                remainingAmount,
                Number(invoice.balance_due)
            );

            if(
                allocatedAmount <= 0
            ){
                continue;
            }

            await client.query(
            `
            INSERT INTO payment_allocations
            (
                payment_id,
                invoice_id,
                allocated_amount
            )
            VALUES
            (
                $1,$2,$3
            )
            `,
            [
                paymentId,
                invoice.invoice_id,
                allocatedAmount
            ]
            );

            const newBalance =
            Number(invoice.balance_due)
            -
            allocatedAmount;

            let newStatus = "UNPAID";

            if(newBalance <= 0) {
                newStatus = "PAID";
            } else {
                newStatus = "PARTIALLY_PAID";
            }

            await client.query(
            `
            UPDATE invoices
            SET
                balance_due = $1,
                status = $2
            WHERE invoice_id = $3
            `,
            [
                newBalance,
                newStatus,
                invoice.invoice_id
            ]
            );

            remainingAmount -= allocatedAmount;
        }

        await createLedgerEntry(
            client,
            company_id,
            party_id,
            "PAYMENT",
            transactionId,
            0,
            amount_received
        );

        await client.query(
        `
        INSERT INTO transaction_timeline
        (
            transaction_id,
            event_type,
            event_description
        )
        VALUES
        (
            $1,$2,$3
        )
        `,
        [
            transactionId,
            "PAYMENT_RECEIVED",
            `Payment ${paymentNumber} received`
        ]
        );

        await client.query(
            "COMMIT"
        );

        return paymentResult.rows[0];

    } catch(error){

        await client.query(
            "ROLLBACK"
        );

        throw error;

    } finally {

        client.release();
    }
};