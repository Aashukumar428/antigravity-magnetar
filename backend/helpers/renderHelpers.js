const rules =
require("./renderRules");

function buildHeader(
    company,
    quotation
){

    return `
    <div class="header">

        <h1>
            ${company.company_name}
        </h1>

        <h2>
            QUOTATION
        </h2>

        <p>
            ${quotation.quotation_number}
        </p>

    </div>
    `;
}

function buildCustomerBlock(
    customer
){

    return `
    <div class="customer-block">

        <b>Customer</b>

        <br>

        ${customer.party_name}

        <br>

        ${customer.legal_name || ""}

    </div>
    `;
}

function buildSummaryTable(
    quotation
){

    return `
    <table
    class="summary"
    border="1"
    >

        <tr>
            <td>Taxable Amount</td>
            <td>₹ ${quotation.subtotal}</td>
        </tr>

        <tr>
            <td>GST Amount</td>
            <td>₹ ${quotation.gst_amount}</td>
        </tr>

        <tr>
            <td>Round Off</td>
            <td>₹ ${quotation.round_off}</td>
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
    `;
}

function buildSignature(
    company
){

    return `
    <div class="signature">

        For

        ${company.company_name}

        <br><br><br>

        ____________________

        <br>

        Authorized Signatory

    </div>
    `;
}

function buildItemTable(
    quotation,
    items
){

    let headerHtml = `
    <tr>
        <th>SL</th>
        <th>ITEM DESCRIPTION</th>
        <th>HSN</th>
        <th>QTY</th>
        <th>UNIT</th>
    `;

    if(
        rules.showMRP(
            quotation
        )
    ){

        headerHtml += `
        <th>MRP</th>
        `;
    }

    headerHtml += `
        <th>RATE</th>
    `;

    if(
        rules.showDiscount(
            quotation
        )
    ){

        headerHtml += `
        <th>DISCOUNT</th>
        `;
    }

    headerHtml += `
        <th>GST %</th>
    `;

    headerHtml += `
        <th>TAXABLE VALUE</th>
        
        <th>GST AMOUNT</th>
    `;

    headerHtml += `
        <th>AMOUNT</th>
    </tr>
    `;

    let rowsHtml = "";

    let taxableTotal = 0;

    let gstTotal = 0;

    let amountTotal = 0;

    items.forEach(
    (
        item,
        index
    ) => {

        taxableTotal +=
        Number(
            item.taxable_amount || 0
        );

        gstTotal +=
        Number(
            item.gst_amount || 0
        );

        amountTotal +=
        Number(
            item.amount || 0
        );

        rowsHtml += `
        <tr>

            <td>
            ${index + 1}
            </td>

            <td>
            ${item.item_name_snapshot || ""}
            </td>

            <td>
            ${item.hsn_code_snapshot || ""}
            </td>

            <td>
            ${item.qty}
            </td>

            <td>
            ${item.unit_snapshot || ""}
            </td>
        `;

        if(
            rules.showMRP(
                quotation
            )
        ){

            rowsHtml += `
            <td>
            ${item.mrp_snapshot || ""}
            </td>
            `;
        }

        rowsHtml += `
            <td>
            ${item.rate}
            </td>
        `;

        if(
            rules.showDiscount(
                quotation
            )
        ){

            rowsHtml += `
            <td>
            ${item.discount || 0}
            </td>
            `;
        }

        rowsHtml += `
            <td>
            ${item.gst_rate || 0}%
            </td>
        `;

        rowsHtml += `
            <td>
            ₹ ${item.taxable_amount}
            </td>

            <td>
            ₹ ${item.gst_amount || 0}
            </td>
        `;

        rowsHtml += `
            <td>
            ₹ ${item.amount}
            </td>

        </tr>
        `;
    });

    let footerHtml = "";

    if(
        rules.showItemFooter(
            quotation
        )
    ){

        let colSpan = 7;

        if(
            rules.showMRP(
                quotation
            )
        ){
            colSpan++;
        }

        if(
            rules.showDiscount(
                quotation
            )
        ){
            colSpan++;
        }

        footerHtml = `
        <tr>

            <td colspan="${colSpan}">

                <b>TOTAL</b>

            </td>

            <td>
                <b>
                ₹ ${taxableTotal.toFixed(2)}
                </b>
            </td>

            <td>
                <b>
                ₹ ${gstTotal.toFixed(2)}
                </b>
            </td>

            <td>
                <b>
                ₹ ${amountTotal.toFixed(2)}
                </b>
            </td>

        </tr>
        `;
    }

    return `
    <table class="items">

        <thead>

            ${headerHtml}

        </thead>

        <tbody>

            ${rowsHtml}

            ${footerHtml}

        </tbody>

    </table>
    `;
}

module.exports = {

    buildHeader,

    buildCustomerBlock,

    buildItemTable,

    buildSummaryTable,

    buildSignature
};
