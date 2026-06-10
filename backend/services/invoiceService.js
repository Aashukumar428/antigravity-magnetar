const pool = require("../config/db");

const {
    createLedgerEntry
} =
require(
    "../helpers/ledgerHelper"
);

const {
    generateNumber
} = require("../helpers/numberSeries");

exports.convertToInvoice = async (
    salesOrderId,
    invoiceData = {}
) => {

    const client = await pool.connect();

    try {

        await client.query("BEGIN");

        const salesOrderResult =
        await client.query(
        `
        SELECT *
        FROM sales_orders
        WHERE sales_order_id = $1
        `,
        [salesOrderId]
        );

        if(!salesOrderResult.rows.length){

            throw new Error(
                "Sales Order not found"
            );
        }

        const salesOrder =
        salesOrderResult.rows[0];

        const {

            invoice_date,

            due_date,

            place_of_supply,

            place_of_supply_code,

            dispatch_from,

            delivery_address_snapshot,

            company_bank_account_id,

            invoice_type = "NORMAL",

            general_terms_enabled = true,

            additional_terms_json = []

        }
        =
        invoiceData;

        const existingInvoice =
        await client.query(
        `
        SELECT *
        FROM invoice_links
        WHERE sales_order_id = $1
        LIMIT 1
        `,
        [salesOrderId]
        );

        if(existingInvoice.rows.length){

            throw new Error(
                "Invoice already created"
            );
        }

        const transactionResult =
        await client.query(
        `
        SELECT *
        FROM transactions
        WHERE transaction_id = $1
        `,
        [salesOrder.transaction_id]
        );

        const transaction =
        transactionResult.rows[0];

        const invoiceNumber =
        await generateNumber(
            transaction.company_id,
            "INVOICE"
        );

        const companyResult =
        await client.query(
        `
        SELECT *
        FROM companies
        WHERE company_id = $1
        `,
        [
        transaction.company_id
        ]
        );

        const company =
        companyResult.rows[0];


        const invoiceTransaction =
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
            $1,$2,$3,$4,CURRENT_DATE,$5,$6
        )
        RETURNING *
        `,
        [
            transaction.company_id,
            invoiceNumber,
            "INVOICE",
            salesOrder.party_id,
            "DRAFT",
            salesOrder.remarks
        ]
        );

        const invoiceTransactionId =
        invoiceTransaction.rows[0]
        .transaction_id;


        const itemResult =
        await client.query(
        `
        SELECT *
        FROM sales_order_items
        WHERE sales_order_id = $1
        `,
        [salesOrderId]
        );

        if(
        itemResult.rows.length === 0
        ){
        throw new Error(
        "Cannot convert Sales Order with no items"
        );
        }

        const invoiceResult =
        await client.query(
        `
        INSERT INTO invoices
        (
            transaction_id,
            invoice_number,
            party_id,
            invoice_date,
            status,

            subtotal,
            discount,
            gst_amount,
            grand_total,
            balance_due,

            round_off,
            amount_in_words,

            gst_mode,
            gst_display_mode,

            customer_name_snapshot,
            customer_legal_name_snapshot,
            customer_address_snapshot,
            customer_city_snapshot,
            customer_state_snapshot,
            customer_state_code_snapshot,
            customer_pincode_snapshot,
            customer_gstin_snapshot,
            customer_contact_snapshot,
            customer_mobile_snapshot,
            customer_email_snapshot,

            company_name_snapshot,
            company_legal_name_snapshot,    
            company_gstin_snapshot,
            company_pan_snapshot,
            company_mobile_snapshot,
            company_email_snapshot,
            company_website_snapshot,
            company_address_snapshot,
            company_city_snapshot,
            company_state_snapshot,
            company_pincode_snapshot,

            due_date,
            place_of_supply,
            place_of_supply_code,
            dispatch_from,
            delivery_address_snapshot,
            company_bank_account_id,
            invoice_type,
            general_terms_enabled,
            additional_terms_json
        )
        VALUES
        (
            $1,$2,$3,
            COALESCE($4,CURRENT_DATE),
            $5,

            $6,$7,$8,$9,$10,

            $11,$12,

            $13,$14,

            $15,$16,$17,$18,$19,
            $20,$21,$22,$23,$24,$25,

            $26,$27,$28,$29,$30,
            $31,$32,$33,$34,$35,$36,

            $37,$38,$39,$40,$41,
            $42,$43,$44,$45
        )
        RETURNING *
        `,
        [
            invoiceTransactionId,
            invoiceNumber,
            salesOrder.party_id,

            invoice_date || null,

            "DRAFT",

            salesOrder.subtotal,
            salesOrder.discount,
            salesOrder.gst_amount,
            salesOrder.grand_total,
            salesOrder.grand_total,

            salesOrder.round_off,
            salesOrder.amount_in_words,

            salesOrder.gst_mode,
            salesOrder.gst_display_mode,

            salesOrder.customer_name_snapshot,
            salesOrder.customer_legal_name_snapshot,
            salesOrder.customer_address_snapshot,
            salesOrder.customer_city_snapshot,
            salesOrder.customer_state_snapshot,
            salesOrder.customer_state_code_snapshot,
            salesOrder.customer_pincode_snapshot,
            salesOrder.customer_gstin_snapshot,
            salesOrder.customer_contact_snapshot,
            salesOrder.customer_mobile_snapshot,
            salesOrder.customer_email_snapshot,

            company.company_name,
            company.legal_name,
            company.gstin,
            company.pan,
            company.mobile,
            company.email,
            company.website,
            company.address,
            company.city,
            company.state,
            company.pincode,

            due_date,
            place_of_supply,
            place_of_supply_code,
            dispatch_from,
            delivery_address_snapshot,
            company_bank_account_id,
            invoice_type,
            general_terms_enabled,
            JSON.stringify(additional_terms_json)
        ]
        );


        const invoiceId =
        invoiceResult.rows[0].invoice_id;

        

        for(const item of itemResult.rows){

            await client.query(
            `
            INSERT INTO invoice_items
            (
                invoice_id,
                item_type,
                item_id,
                qty,
                rate,
                discount,
                gst_rate,
                amount,

                taxable_amount,

                cgst_rate,
                sgst_rate,
                igst_rate,

                cgst_amount,
                sgst_amount,
                igst_amount,

                is_gst_inclusive,

                item_name_snapshot,
                hsn_code_snapshot,
                unit_snapshot,
                mrp_snapshot
            )
            VALUES
            (
                $1,$2,$3,$4,$5,$6,$7,$8,
                $9,$10,$11,$12,$13,$14,
                $15,$16,$17,$18,$19,$20
            )
            `,
            [
                invoiceId,
                item.item_type,
                item.item_id,
                item.qty,
                item.rate,
                item.discount,
                item.gst_rate,
                item.amount,

                item.taxable_amount,

                item.cgst_rate,
                item.sgst_rate,
                item.igst_rate,

                item.cgst_amount,
                item.sgst_amount,
                item.igst_amount,

                item.is_gst_inclusive,

                item.item_name_snapshot,
                item.hsn_code_snapshot,
                item.unit_snapshot,
                item.mrp_snapshot
            ]
            );
        }

        await client.query(
        `
        INSERT INTO invoice_links
        (
            invoice_id,
            sales_order_id
        )
        VALUES
        (
            $1,$2
        )
        `,
        [
            invoiceId,
            salesOrderId
        ]
        );

        await client.query(
        `
        UPDATE sales_orders
        SET status = 'INVOICED'
        WHERE sales_order_id = $1
        `,
        [salesOrderId]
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
            salesOrder.transaction_id,
            "CONVERTED_TO_INVOICE",
            `Converted to ${invoiceNumber}`
        ]
        );

        await createLedgerEntry(
            client,
            salesOrder.company_id,
            salesOrder.party_id,
            "INVOICE",
            invoiceTransactionId,
            Number(
                invoiceResult.rows[0]
                .grand_total
            ),
            0
        );

        await client.query("COMMIT");

        return {
            success: true,
            invoice_id: invoiceId,
            invoice_number: invoiceNumber,
            items_copied: itemResult.rows.length
        };

    } catch(error){

        await client.query("ROLLBACK");
        throw error;

    } finally {

        client.release();
    }
};