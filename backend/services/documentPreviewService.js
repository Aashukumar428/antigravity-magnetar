const pool = require("../config/db");

exports.getQuotationPreview = async (
    quotationId
) => {

    const quotationResult =
    await pool.query(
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
            "Quotation Not Found"
        );
    }

    const quotation =
    quotationResult.rows[0];

    const partyResult =
    await pool.query(
    `
    SELECT *
    FROM parties
    WHERE party_id = $1
    `,
    [
        quotation.party_id
    ]
    );

    const itemsResult =
    await pool.query(
    `
    SELECT *
    FROM quotation_items
    WHERE quotation_id = $1
    ORDER BY quotation_item_id
    `,
    [quotationId]
    );

    const templateResult =
    await pool.query(
    `
    SELECT *
    FROM document_templates
    WHERE template_id =
    COALESCE($1,1)
    `,
    [
        quotation.template_id
    ]
    );

    const sectionsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_sections
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const columnsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_columns
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const termsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_terms
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const settingsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_settings
    WHERE template_id = 1
    `
    );

    return {

        template:
        templateResult.rows[0],

        settings:
        settingsResult.rows,

        sections:
        sectionsResult.rows,

        columns:
        columnsResult.rows,

        quotation,

        customer:
        partyResult.rows[0],

        items:
        itemsResult.rows,

        terms:
        termsResult.rows,

        summary: {

            subtotal:
            quotation.subtotal,

            discount:
            quotation.discount,

            gst_amount:
            quotation.gst_amount,

            round_off:
            quotation.round_off,

            grand_total:
            quotation.grand_total,

            amount_in_words:
            quotation.amount_in_words
        }
    };
};

exports.getInvoicePreview = async (
    invoiceId
) => {

    const invoiceResult =
    await pool.query(
    `
    SELECT *
    FROM invoices
    WHERE invoice_id = $1
    `,
    [invoiceId]
    );

    if(
        invoiceResult.rows.length === 0
    ){
        throw new Error(
            "Invoice Not Found"
        );
    }

    const invoice =
    invoiceResult.rows[0];

    const partyResult =
    await pool.query(
    `
    SELECT *
    FROM parties
    WHERE party_id = $1
    `,
    [
        invoice.party_id
    ]
    );

    const itemsResult =
    await pool.query(
    `
    SELECT *
    FROM invoice_items
    WHERE invoice_id = $1
    ORDER BY invoice_item_id
    `,
    [invoiceId]
    );

    const templateResult =
    await pool.query(
    `
    SELECT *
    FROM document_templates
    WHERE template_id = 1
    `
    );

    const sectionsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_sections
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const columnsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_columns
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const termsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_terms
    WHERE template_id = 1
    ORDER BY display_order
    `
    );

    const settingsResult =
    await pool.query(
    `
    SELECT *
    FROM document_template_settings
    WHERE template_id = 1
    `
    );

    return {

        template:
        templateResult.rows[0],

        settings:
        settingsResult.rows,

        sections:
        sectionsResult.rows,

        columns:
        columnsResult.rows,

        invoice,

        customer:
        partyResult.rows[0],

        items:
        itemsResult.rows,

        terms:
        termsResult.rows,

        summary: {

            subtotal:
            invoice.subtotal,

            discount:
            invoice.discount,

            gst_amount:
            invoice.gst_amount,

            round_off:
            invoice.round_off,

            grand_total:
            invoice.grand_total,

            amount_in_words:
            invoice.amount_in_words
        }
    };
};