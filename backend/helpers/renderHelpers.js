
const {
    getRenderSettings
}
=
require("./renderSettings");

const rules =
require("./renderRules");

function formatCurrency(
    amount
){

    return Number(
        amount || 0
    ).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );
}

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

    const settings =
    getRenderSettings(
        quotation,
        items
    );

    let taxableTotal = 0;
    let gstTotal = 0;
    let amountTotal = 0;

    let totalCGST = 0;
    let totalSGST = 0;
    let totalIGST = 0;

    let headerHtml = `
    <tr>
        <th>SL</th>
        <th>ITEM DESCRIPTION</th>
        <th>HSN</th>
        <th>QTY</th>
        <th>UNIT</th>
    `;

    if(settings.showMRP){

        headerHtml += `
        <th>MRP</th>
        `;
    }

    headerHtml += `
        <th>RATE</th>
    `;

    if(settings.showDiscount){

        headerHtml += `
        <th>DISCOUNT</th>
        `;
    }

    if(
        rules.isSplitGST(
            quotation
        )
    ){

        headerHtml += `
        <th>CGST %</th>
        <th>CGST AMOUNT</th>
        <th>SGST %</th>
        <th>SGST AMOUNT</th>
        <th>TAXABLE VALUE</th>
        <th>AMOUNT</th>
        `;
    }

    else{

        headerHtml += `
        <th>GST %</th>
        <th>TAXABLE VALUE</th>
        <th>GST AMOUNT</th>
        <th>AMOUNT</th>
        `;
    }

    headerHtml += `
    </tr>
    `;

    let rowsHtml = "";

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

        totalCGST +=
        Number(
            item.cgst_amount || 0
        );

        totalSGST +=
        Number(
            item.sgst_amount || 0
        );

        totalIGST +=
        Number(
            item.igst_amount || 0
        );

        rowsHtml += `
        <tr>

            <td>${index + 1}</td>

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

        if(settings.showMRP){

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

        if(settings.showDiscount){

            rowsHtml += `
            <td>
            ${item.discount || 0}
            </td>
            `;
        }

        if(
            rules.isSplitGST(
                quotation
            )
        ){

            rowsHtml += `
            <td class="amount-cell">
            ${item.cgst_rate || 0}%
            </td>

            <td class="amount-cell">
            ₹ ${formatCurrency(
                item.cgst_amount
            )}
            </td>

            <td class="amount-cell">
            ${item.sgst_rate || 0}%
            </td>

            <td class="amount-cell">
            ₹ ${formatCurrency(
                item.sgst_amount
            )}
            </td>

            <td class="amount-cell">
            ₹ ${formatCurrency(
                item.taxable_amount
            )}
            </td>

            <td class="amount-cell">
            ₹ ${formatCurrency(
                item.amount
            )}
            </td>
            `;
        }

        else{

            rowsHtml += `
            <td>
            ${item.gst_rate || 0}%
            </td>

            <td>
            ₹ ${formatCurrency(
                item.taxable_amount
            )}
            </td>

            <td>
            ₹ ${formatCurrency(
                item.gst_amount
            )}
            </td>

            <td>
            ₹ ${formatCurrency(
                item.amount
            )}
            </td>
            `;
        }

        rowsHtml += `
        </tr>
        `;
    });

    let footerHtml = "";

    if(
        rules.showItemFooter(
            quotation
        )
    ){

        let colSpan = 6;

        if(settings.showMRP){
            colSpan++;
        }

        if(settings.showDiscount){
            colSpan++;
        }

        if(
            rules.isSplitGST(
                quotation
            )
        ){

            footerHtml = `
            <tr>

                <td colspan="${colSpan}">
                    <b>TOTAL</b>
                </td>

                <td></td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        totalCGST
                    )}
                    </b>
                </td>

                <td></td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        totalSGST
                    )}
                    </b>
                </td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        taxableTotal
                    )}
                    </b>
                </td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        amountTotal
                    )}
                    </b>
                </td>

            </tr>
            `;
        }

        else{

            footerHtml = `
            <tr>

                <td colspan="${colSpan + 2}">
                    <b>TOTAL</b>
                </td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        taxableTotal
                    )}
                    </b>
                </td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        gstTotal
                    )}
                    </b>
                </td>

                <td class="amount-cell">
                    <b>
                    ₹ ${formatCurrency(
                        amountTotal
                    )}
                    </b>
                </td>

            </tr>
            `;
        }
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
    quotation,
    items = []
){

    let totalCGST = 0;

    let totalSGST = 0;

    let totalIGST = 0;

    items.forEach(
    item =>
    {

        totalCGST += Number(
            item.cgst_amount || 0
        );

        totalSGST += Number(
            item.sgst_amount || 0
        );

        totalIGST += Number(
            item.igst_amount || 0
        );
    });

    let gstBreakupHtml = "";

    if(
        rules.isSplitGST(
            quotation
        )
    ){

        const firstItem =
        items[0] || {};

        gstBreakupHtml = `

        <tr>
            <td>
                CGST (${firstItem.cgst_rate || 0}%)
            </td>

            <td class="amount-cell">
                ₹ ${formatCurrency(
                    totalCGST
                )}
            </td>
        </tr>

        <tr>
            <td>
                SGST (${firstItem.sgst_rate || 0}%)
            </td>

            <td class="amount-cell">
                ₹ ${formatCurrency(
                    totalSGST
                )}
            </td>
        </tr>
        `;
    }

    else if(
        rules.isIGST(
            quotation
        )
    ){

        gstBreakupHtml = `

        <tr>
            <td>
                IGST
            </td>

            <td>
                ₹ ${formatCurrency(
                    totalIGST
                )}
            </td>
        </tr>
        `;
    }

    return `
    <table
    class="summary"
    border="1"
    >

        <tr>
            <td>
                Taxable Amount
            </td>

            <td>
                ₹ ${formatCurrency(
                    quotation.subtotal
                )}
            </td>
        </tr>

        ${gstBreakupHtml}

        <tr>
            <td>
                GST Amount
            </td>

            <td>
                ₹ ${formatCurrency(
                    quotation.gst_amount
                )}
            </td>
        </tr>

        <tr>
            <td>
                Round Off
            </td>

            <td>
                ₹ ${formatCurrency(
                    quotation.round_off
                )}
            </td>
        </tr>

        <tr>

            <td>
                <b>
                Grand Total
                </b>
            </td>

            <td>
                <b>
                ₹ ${formatCurrency(
                    quotation.grand_total
                )}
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


module.exports = {

    buildHeader,

    buildCustomerBlock,

    buildItemTable,

    buildSummaryTable,

    buildSignature
};
