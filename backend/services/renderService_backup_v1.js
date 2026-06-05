const pool = require("../config/db");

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

    let itemRows = "";

    itemsResult.rows.forEach(
    (
        item,
        index
    ) => {

        itemRows += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.item_name_snapshot || ""}</td>
            <td>${item.hsn_code_snapshot || ""}</td>
            <td>${item.qty}</td>
            <td>${item.unit_snapshot || ""}</td>
            <td>${item.rate}</td>
            <td>${item.gst_rate}%</td>
            <td>₹ ${item.amount}</td>
        </tr>
        `;
    });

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

<div class="header">

<h1>
${company.company_name}
</h1>

<p>
Quotation
</p>

</div>

<table class="info-table">

<tr>

<td>

<b>Customer</b><br>

${customer.party_name}<br>

${customer.legal_name || ""}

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

<table class="items">

<thead>

<tr>

<th>SL</th>

<th>Item Description</th>

<th>HSN</th>

<th>Qty</th>

<th>Unit</th>

<th>Rate</th>

<th>GST%</th>

<th>Amount</th>

</tr>

</thead>

<tbody>

${itemRows}

</tbody>

</table>

<table
class="summary"
border="1"
>

<tr>

<td>Taxable Amount</td>

<td>
₹ ${quotation.subtotal}
</td>

</tr>

<tr>

<td>GST</td>

<td>
₹ ${quotation.gst_amount}
</td>

</tr>

<tr>

<td>Round Off</td>

<td>
₹ ${quotation.round_off}
</td>

</tr>

<tr>

<td>
<b>Grand Total</b>
</td>

<td>
<b>
₹ ${quotation.grand_total}
</b>
</td>

</tr>

</table>

<div class="terms">

<b>
Amount In Words:
</b>

<br><br>

${quotation.amount_in_words}

</div>

<div class="signature">

For

${company.company_name}

<br><br><br>

____________________

<br>

Authorized Signatory

</div>

</body>

</html>
`;
};