const pool =
require("../config/db");

const {
    generateNumber
}
=
require("../helpers/numberSeries");

const {
    convertNumberToWords
}
=
require("../helpers/amountInWords");

exports.getAllQuotations =
async () => {

    const result =
    await pool.query(
    `
    SELECT *
    FROM quotations
    ORDER BY quotation_id DESC
    `
    );

    return result.rows;
};

exports.getQuotationById =
async (id) => {

    const quotation =
    await pool.query(
    `
    SELECT *
    FROM quotations
    WHERE quotation_id = $1
    `,
    [id]
    );

    const items =
    await pool.query(
    `
    SELECT *
    FROM quotation_items
    WHERE quotation_id = $1
    `,
    [id]
    );

    return {

        quotation:
        quotation.rows[0],

        items:
        items.rows
    };
};

exports.createQuotation =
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
            quotation_date,
            valid_until,
            price_list_id,
            remarks,
            discount_type,
            gst_mode,
            items,
        } = data;

        const quotationNumber =
        await generateNumber(
            company_id,
            "QUOTATION"
        );

        const partyResult =
        await client.query(
        `
SELECT *
FROM parties
WHERE party_id = $1
`,
        [party_id]
        );

        const party =
        partyResult.rows[0];

        const addressResult =
        await client.query(
        `
SELECT *
FROM party_addresses
WHERE party_id = $1
AND is_default = true
LIMIT 1
`,
        [party_id]
        );

        const address =
        addressResult.rows[0] || {};

        const contactResult =
        await client.query(
        `
SELECT *
FROM party_contacts
WHERE party_id = $1
AND is_primary = true
LIMIT 1
`,
        [party_id]
        );

        const contact =
        contactResult.rows[0] || {};

        const gstResult =
        await client.query(
        `
SELECT *
FROM party_gst_profiles
WHERE party_id = $1
AND is_default = true
LIMIT 1
`,
        [party_id]
        );

        const gst =
        gstResult.rows[0] || {};

        const customerSnapshot = {

            customer_name_snapshot:
                party.party_name,

            customer_legal_name_snapshot:
                party.legal_name,

            customer_address_snapshot:
                [
                    address.address_line1,
                    address.address_line2
                ]
                .filter(Boolean)
                .join(", "),

            customer_city_snapshot:
                address.city,

            customer_state_snapshot:
                address.state,

            customer_state_code_snapshot:
                gst.state_code,

            customer_pincode_snapshot:
                address.pincode,

            customer_gstin_snapshot:
                gst.gstin,

            customer_contact_snapshot:
                contact.contact_name,

            customer_mobile_snapshot:
                contact.mobile,

            customer_email_snapshot:
                contact.email
        };

        let subtotal = 0;

        let totalDiscount = 0;

        let totalGst = 0;

        let grandTotal = 0;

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
                quotationNumber,
                "QUOTATION",
                party_id,
                quotation_date,
                "DRAFT",
                remarks
            ]
        );

        const transactionId =
        transactionResult.rows[0]
        .transaction_id;

        const quotationResult =
        await client.query(
            `
            INSERT INTO quotations
            (
                transaction_id,
                quotation_number,
                party_id,
                quotation_date,
                valid_until,
                price_list_id,
                status,
                discount_type,
                remarks,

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
                customer_email_snapshot
            )
            VALUES
            (
                $1,$2,$3,$4,$5,$6,$7,$8,$9,
                $10,$11,
                $12,$13,$14,$15,$16,$17,
                $18,$19,$20,$21,$22
            )
            RETURNING *
            `,
            [
                transactionId,
                quotationNumber,
                party_id,
                quotation_date,
                valid_until,
                price_list_id,
                "DRAFT",
                discount_type ||
                "ITEM_WISE",
                remarks,

                gst_mode || "AUTO",

                gst_mode === "CGST_SGST"
                    ? "SPLIT"
                    : "SEPARATE",

                customerSnapshot.customer_name_snapshot,
                customerSnapshot.customer_legal_name_snapshot,
                customerSnapshot.customer_address_snapshot,
                customerSnapshot.customer_city_snapshot,
                customerSnapshot.customer_state_snapshot,
                customerSnapshot.customer_state_code_snapshot,
                customerSnapshot.customer_pincode_snapshot,
                customerSnapshot.customer_gstin_snapshot,
                customerSnapshot.customer_contact_snapshot,
                customerSnapshot.customer_mobile_snapshot,
                customerSnapshot.customer_email_snapshot
            ]
        );

        const quotationId =
        quotationResult.rows[0]
        .quotation_id;

        for(const item of items){

            const {
                item_id,
                item_name,
                description,
                qty,
                rate,
                discount,
                gst_rate,
                gst_mode,
                is_gst_inclusive
            } = item;

            let itemNameSnapshot = item_name;

            let hsnSnapshot = null;

            let unitSnapshot = null;

            let mrpSnapshot = null;

            if(item_id){

                const itemResult =
                await client.query(
                `
                SELECT
                    i.item_name,
                    h.hsn_code,
                    u.unit_short_name
                FROM items i
                LEFT JOIN hsn_master h
                ON i.hsn_id = h.hsn_id
                LEFT JOIN units u
                ON i.unit_id = u.unit_id
                WHERE i.item_id = $1
                `,
                [item_id]
                );

                if(itemResult.rows.length){

                    const row =
                    itemResult.rows[0];

                    itemNameSnapshot =
                    row.item_name;

                    hsnSnapshot =
                    row.hsn_code;

                    unitSnapshot =
                    row.unit_short_name;
                }
            }

            const qtyValue =
            Number(qty || 0);

            const rateValue =
            Number(rate || 0);

            const discountValue =
            Number(discount || 0);

            const gstRateValue =
            Number(gst_rate || 0);

            const lineBase =
            qtyValue * rateValue;

            let taxableAmount = 0;

            let gstAmount = 0;

            const gstMode =
            item.gst_mode ||
            gst_mode ||
            null;

            let cgstRate = null;
            let sgstRate = null;
            let igstRate = null;

            let cgstAmount = null;
            let sgstAmount = null;
            let igstAmount = null;

            let lineAmount = 0;

            if(is_gst_inclusive){

                lineAmount =
                lineBase - discountValue;

                taxableAmount =
                lineAmount /
                (1 + gstRateValue / 100);

                gstAmount =
                lineAmount -
                taxableAmount;
               
                if(
                    gstMode === "CGST_SGST"
                ){

                    cgstRate =
                    gstRateValue / 2;

                    sgstRate =
                    gstRateValue / 2;

                    cgstAmount =
                    gstAmount / 2;

                    sgstAmount =
                    gstAmount / 2;
                }
                else{

                    igstRate =
                    gstRateValue;

                    igstAmount =
                    gstAmount;
                }
            }
            else{

                taxableAmount =
                lineBase -
                discountValue;

                gstAmount =
                taxableAmount *
                gstRateValue / 100;

                if(
                    gstMode === "CGST_SGST"
                ){

                    cgstRate =
                    gstRateValue / 2;

                    sgstRate =
                    gstRateValue / 2;

                    cgstAmount =
                    gstAmount / 2;

                    sgstAmount =
                    gstAmount / 2;
                }
                else{

                    igstRate =
                    gstRateValue;

                    igstAmount =
                    gstAmount;
                }

                lineAmount =
                taxableAmount +
                gstAmount;
            }

            subtotal += taxableAmount;

            totalDiscount +=
            discountValue;

            totalGst +=
            gstAmount;

            grandTotal +=
            lineAmount;

            await client.query(
            `
            INSERT INTO quotation_items
            (
                quotation_id,
                item_type,
                item_id,
                description,
                qty,
                rate,
                discount,
                gst_rate,
                cgst_rate,
                sgst_rate,
                igst_rate,
                amount,
                is_gst_inclusive,
                taxable_amount,
                gst_amount,
                cgst_amount,
                sgst_amount,
                igst_amount,
                item_name_snapshot,
                hsn_code_snapshot,
                unit_snapshot,
                mrp_snapshot
            )
            VALUES
            (
                $1,$2,$3,$4,$5,$6,$7,$8,
                $9,$10,$11,$12,$13,$14,
                $15,$16,$17,$18,$19,$20,
                $21,$22
            )
            `,
            [
                quotationId,

                item_id
                    ? "ITEM"
                    : "CUSTOM",

                item_id,

                description,

                qtyValue,

                rateValue,

                discountValue,

                gstRateValue,

                cgstRate,

                sgstRate,

                igstRate,

                lineAmount,

                is_gst_inclusive,

                taxableAmount,

                gstAmount,

                cgstAmount,

                sgstAmount,

                igstAmount,

                itemNameSnapshot,

                hsnSnapshot,

                unitSnapshot,

                mrpSnapshot
            ]
            );
        }

        const roundedTotal =
        Math.round(grandTotal);

        const roundOff =
        roundedTotal -
        grandTotal;

        const amountInWords =
        convertNumberToWords(
            roundedTotal
        );

        await client.query(
        `
        UPDATE quotations
        SET
            subtotal = $1,
            discount = $2,
            gst_amount = $3,
            grand_total = $4,
            round_off = $5,
            amount_in_words = $6
        WHERE quotation_id = $7
        `,
        [
            subtotal,
            totalDiscount,
            totalGst,
            roundedTotal,
            roundOff,
            amountInWords,
            quotationId
        ]
        );

        const finalQuotation =
        await client.query(
        `
        SELECT *
        FROM quotations
        WHERE quotation_id = $1
        `,
        [
            quotationId
        ]
        );

        console.log("SO NUMBER:", salesOrderNumber);
        await client.query("COMMIT");
        console.log("COMMIT SUCCESS");
        return finalQuotation.rows[0];

    }
    catch(error){

        await client.query(
            "ROLLBACK"
        );

        throw error;
    }
    finally{

        client.release();
    }
};

exports.convertToSalesOrder =
async (quotationId) => {

    const client =
    await pool.connect();

    try {

        await client.query(
            "BEGIN"
        );

        const quotationResult =
        await client.query(
        `
        SELECT *
        FROM quotations
        WHERE quotation_id = $1
        `,
        [quotationId]
        );

        if(
            quotationResult.rows.length === 0
        ){
            throw new Error(
                "Quotation not found"
            );
        }

        const quotation =
        quotationResult.rows[0];

        if(
            quotation.status ===
            "CANCELLED"
        ){
            throw new Error(
                "Cancelled quotation cannot be converted"
            );
        }

        if(
            quotation.status ===
            "CONVERTED"
        ){
            throw new Error(
                "Quotation already converted"
            );
        }

        const quotationItemsResult = await client.query(
            `
            SELECT *
            FROM quotation_items
            WHERE quotation_id = $1
            ORDER BY quotation_item_id
            `,
            [quotationId]
        );

        const transactionResult = await client.query(
            `
            SELECT *
            FROM transactions
            WHERE transaction_id = $1
            `,
            [quotation.transaction_id]
        );

        const transaction = transactionResult.rows[0];

        const salesOrderNumber = await generateNumber(
            transaction.company_id,
            "SALES_ORDER"
        );

        const newTransactionResult = await client.query(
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
                transaction.company_id,
                salesOrderNumber,
                "SALES_ORDER",
                quotation.party_id,
                new Date(),
                "DRAFT",
                quotation.remarks
            ]
        );

        const newTransaction = newTransactionResult.rows[0];

        const salesOrderResult =
        await client.query(
        `
        INSERT INTO sales_orders
        (
            transaction_id,
            sales_order_number,
            party_id,
            order_source,
            order_date,
            status,

            subtotal,
            discount,
            gst_amount,
            grand_total,

            remarks,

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
            customer_email_snapshot
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,
            $7,$8,$9,$10,
            $11,
            $12,$13,
            $14,$15,
            $16,$17,$18,$19,$20,
            $21,$22,$23,$24,$25,$26
        )
        RETURNING *
        `,
        [
            newTransaction.transaction_id,
            salesOrderNumber,
            quotation.party_id,
            "QUOTATION",
            new Date(),
            "DRAFT",

            quotation.subtotal,
            quotation.discount,
            quotation.gst_amount,
            quotation.grand_total,

            quotation.remarks,

            quotation.round_off,
            quotation.amount_in_words,

            quotation.gst_mode,
            quotation.gst_display_mode,

            quotation.customer_name_snapshot,
            quotation.customer_legal_name_snapshot,
            quotation.customer_address_snapshot,
            quotation.customer_city_snapshot,
            quotation.customer_state_snapshot,
            quotation.customer_state_code_snapshot,
            quotation.customer_pincode_snapshot,
            quotation.customer_gstin_snapshot,
            quotation.customer_contact_snapshot,
            quotation.customer_mobile_snapshot,
            quotation.customer_email_snapshot
        ]
        );

        const salesOrder =
        salesOrderResult.rows[0];

        for(
            const quotationItem
            of quotationItemsResult.rows
        ){

            await client.query(
            `
            INSERT INTO sales_order_items
            (
                sales_order_id,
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
                $1,$2,$3,
                $4,$5,$6,$7,
                $8,
                $9,
                $10,$11,$12,
                $13,$14,$15,
                $16,
                $17,$18,$19,$20
            )
            `,
            [
                salesOrder.sales_order_id,

                quotationItem.item_type,
                quotationItem.item_id,

                quotationItem.qty,
                quotationItem.rate,
                quotationItem.discount,
                quotationItem.gst_rate,

                quotationItem.amount,

                quotationItem.taxable_amount,

                quotationItem.cgst_rate,
                quotationItem.sgst_rate,
                quotationItem.igst_rate,

                quotationItem.cgst_amount,
                quotationItem.sgst_amount,
                quotationItem.igst_amount,

                quotationItem.is_gst_inclusive,

                quotationItem.item_name_snapshot,
                quotationItem.hsn_code_snapshot,
                quotationItem.unit_snapshot,
                quotationItem.mrp_snapshot
            ]
            );
        }

        await client.query(
        `
        INSERT INTO sales_order_links
        (
            sales_order_id,
            quotation_id
        )
        VALUES
        (
            $1,
            $2
        )
        `,
        [
            salesOrder.sales_order_id,
            quotation.quotation_id
        ]
        );

        await client.query(
        `
        UPDATE quotations
        SET status = 'CONVERTED'
        WHERE quotation_id = $1
        `,
        [
            quotation.quotation_id
        ]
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
            $1,
            $2,
            $3
        )
        `,
        [
            quotation.transaction_id,
            "CONVERTED_TO_SO",
            `Converted to ${salesOrder.sales_order_number}`
        ]
        );

        await client.query("COMMIT");

        return {
            success: true,

            quotation_id:
                quotation.quotation_id,

            sales_order_id:
                salesOrder.sales_order_id,

            sales_order_number:
                salesOrder.sales_order_number,

            items_copied:
                quotationItemsResult.rows.length
        };

    } catch(error){

        await client.query(
            "ROLLBACK"
        );

        throw error;

    } finally {

        client.release();
    }
};

exports.deleteQuotation =
async (id) => {

    const result =
    await pool.query(
    `
    UPDATE quotations
    SET status = 'CANCELLED'
    WHERE quotation_id = $1
    RETURNING *
    `,
    [id]
    );

    return result.rows[0];
};