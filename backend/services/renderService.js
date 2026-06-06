const pool = require("../config/db");

const {
    buildHeader,
    buildCustomerBlock,
    buildItemTable,
    buildSummaryTable,
    buildSignature
} =
require("../helpers/renderHelpers");

exports.renderQuotation = async (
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

    const transactionResult =
    await pool.query(
    `
    SELECT *
    FROM transactions
    WHERE transaction_id = $1
    `,
    [
        quotation.transaction_id
    ]
    );

    const companyResult =
    await pool.query(
    `
    SELECT *
    FROM companies
    WHERE company_id = $1
    `,
    [
        transactionResult.rows[0]
        .company_id
    ]
    );

    const customerResult =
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

    const company =
    companyResult.rows[0];

    const customer =
    customerResult.rows[0];

  const itemTableHtml =
buildItemTable(
    quotation,
    itemsResult.rows
);
           
    return `
<!DOCTYPE html>
<html>

<head>

<title>
Quotation
</title>

<style>

body{

font-family: Arial;
margin:40px;
}

.header{

text-align:center;
margin-bottom:20px;
}

.info-table{

width:100%;
margin-bottom:20px;
}

.info-table td{

padding:5px;
vertical-align:top;
}

.items{

width:100%;
border-collapse:collapse;
margin-top:20px;
}

.items th,
.items td{

border:1px solid #000;
padding:8px;
font-size:14px;
}

.summary{

margin-top:20px;
width:350px;
margin-left:auto;
}

.summary td{

padding:6px;
}

.amount-cell{

text-align:right;

white-space:nowrap;
}

.summary td:last-child{

text-align:right;

white-space:nowrap;
}

.items td:last-child{

text-align:right;
}

.terms{

margin-top:30px;
}

.signature{

margin-top:60px;
text-align:right;
}

</style>

</head>

<body>

${buildHeader(
    company,
    quotation
)}

<table class="info-table">

<tr>

<td>

${buildCustomerBlock(
    quotation
)}

</td>

<td>

<b>Quotation No:</b>
${quotation.quotation_number}
<br>

<b>Date:</b>
${quotation.quotation_date
.toISOString()
.split("T")[0]}

</td>

</tr>

</table>

${itemTableHtml}

${buildSummaryTable(
    quotation,
    itemsResult.rows
)}

<div class="terms">

<b>
Amount In Words:
</b>

<br><br>

${quotation.amount_in_words}

</div>

${buildSignature(
    company
)}

</body>

</html>
`;
};

exports.renderInvoice = async (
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

    const transactionResult =
    await pool.query(
    `
    SELECT *
    FROM transactions
    WHERE transaction_id = $1
    `,
    [
        invoice.transaction_id
    ]
    );

    const companyResult =
    await pool.query(
    `
    SELECT *
    FROM companies
    WHERE company_id = $1
    `,
    [
        transactionResult.rows[0]
        .company_id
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

    const company =
    companyResult.rows[0];

    const itemTableHtml =
    buildItemTable(
        invoice,
        itemsResult.rows
    );

    return `
<!DOCTYPE html>
<html>

<head>

<title>
Invoice
</title>

<style>

body{
font-family:Arial;
margin:40px;
}

.header{
text-align:center;
margin-bottom:20px;
}

.info-table{
width:100%;
margin-bottom:20px;
}

.info-table td{
padding:5px;
vertical-align:top;
}

.items{
width:100%;
border-collapse:collapse;
margin-top:20px;
}

.items th,
.items td{
border:1px solid #000;
padding:8px;
font-size:14px;
}

.summary{
margin-top:20px;
width:350px;
margin-left:auto;
}

.summary td{
padding:6px;
}

.amount-cell{
text-align:right;
white-space:nowrap;
}

.status-box{
padding:10px;
border:1px solid #000;
margin-top:10px;
display:inline-block;
}

.signature{
margin-top:60px;
text-align:right;
}

</style>

</head>

<body>

${buildHeader(
    company,
    invoice
)}

<table class="info-table">

<tr>

<td>

${buildCustomerBlock(
    invoice
)}

</td>

<td>

<b>Invoice No:</b>
${invoice.invoice_number}

<br>

<b>Date:</b>
${invoice.invoice_date
.toISOString()
.split("T")[0]}

<br>

<div class="status-box">

<b>Status:</b>
${invoice.status}

<br>

<b>Balance Due:</b>
₹${invoice.balance_due}

</div>

</td>

</tr>

</table>

${itemTableHtml}

${buildSummaryTable(
    invoice,
    itemsResult.rows
)}

<div style="margin-top:20px;">

<b>Amount In Words:</b>

<br><br>

${invoice.amount_in_words}

</div>

${buildSignature(
    company
)}

</body>

</html>
`;
};