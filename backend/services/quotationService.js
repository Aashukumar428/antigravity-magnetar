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

        await client.query(
            "COMMIT"
        );

        console.log(
            "COMMIT SUCCESS"
        );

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