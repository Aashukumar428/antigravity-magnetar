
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
    document,
    documentTitle = "QUOTATION"
){

    const companyName =
    document.company_name_snapshot
    ||
    company.company_name
    ||
    "";

    const legalName =
    document.company_legal_name_snapshot
    ||
    company.legal_name
    ||
    "";

    const gstin =
    document.company_gstin_snapshot
    ||
    company.gstin
    ||
    "";

    const pan =
    document.company_pan_snapshot
    ||
    company.pan
    ||
    "";

    const mobile =
    document.company_mobile_snapshot
    ||
    company.mobile
    ||
    "";

    const email =
    document.company_email_snapshot
    ||
    company.email
    ||
    "";

    const website =
    document.company_website_snapshot
    ||
    company.website
    ||
    "";

    const address =
    document.company_address_snapshot
    ||
    company.address
    ||
    "";

    const city =
    document.company_city_snapshot
    ||
    company.city
    ||
    "";

    const state =
    document.company_state_snapshot
    ||
    company.state
    ||
    "";

    const pincode =
    document.company_pincode_snapshot
    ||
    company.pincode
    ||
    "";

    const documentNumber =
    document.quotation_number ||
    document.invoice_number ||
    "";

    return `
    <div class="header">

        <h1>
            ${companyName}
        </h1>

        <p>
            ${legalName || ""}
            <br>
            ${company.address || ""}
            <br>
            ${company.city || ""}
            ${company.state || ""}
            ${company.pincode || ""}
            <br>
            GSTIN: ${gstin || ""}
            <br>
            PAN: ${company.pan || ""}
            <br>
            Mobile: ${company.mobile || ""}
            <br>
            Email: ${company.email || ""}
            <br>
            Website: ${company.website || ""}
        </p>

        <h2>
            ${documentTitle}
        </h2>

        <p>
            ${documentNumber}
        </p>

    </div>
    `;
}

function buildCustomerBlock(
    quotation
){

    return `
    <div class="customer-block">

        <b>Customer</b>

        <br>

        ${quotation.customer_name_snapshot || ""}

        <br>

        ${quotation.customer_legal_name_snapshot || ""}

        <br>

        ${quotation.customer_address_snapshot || ""}

        <br>

        ${quotation.customer_city_snapshot || ""}
        ${quotation.customer_pincode_snapshot || ""}

        <br>

        ${quotation.customer_state_snapshot || ""}
        ${quotation.customer_state_code_snapshot
            ? `(${quotation.customer_state_code_snapshot})`
            : ""
        }

        <br>

        GSTIN :
        ${quotation.customer_gstin_snapshot || "N/A"}

        <br>

        Contact :
        ${quotation.customer_contact_snapshot || "N/A"}

        <br>

        Mobile :
        ${quotation.customer_mobile_snapshot || "N/A"}

        <br>

        Email :
        ${quotation.customer_email_snapshot || "N/A"}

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
        <th>IGST %</th>
        <th>TAXABLE VALUE</th>
        <th>IGST AMOUNT</th>
        <th>AMOUNT</th>
        `;
    }

    headerHtml += `
    </tr>
    `;

    let rowsHtml = "";

    if(items.length === 0)
{
    rowsHtml =
    `
    <tr>
        <td colspan="20">
            No Items Found
        </td>
    </tr>
    `;
}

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
            item.cgst_amount || 0
        )
        +
        Number(
            item.sgst_amount || 0
        )
        +
        Number(
            item.igst_amount || 0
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
            ₹ ${formatCurrency(
                item.rate
            )}
            </td>
        `;

        if(settings.showDiscount){

            rowsHtml += `
            <td>
            ₹ ${formatCurrency(
                item.discount || 0
            )}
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
                Number(item.cgst_amount || 0)
                +
                Number(item.sgst_amount || 0)
                +
                Number(item.igst_amount || 0)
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

                <td colspan="${colSpan}">
                    <b>TOTAL</b>
                </td>

                <td></td>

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
    &&
    (
        totalCGST > 0
        ||
        totalSGST > 0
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
