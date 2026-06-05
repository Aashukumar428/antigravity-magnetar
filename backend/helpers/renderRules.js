function showMRP(quotation) {

    return quotation.show_mrp === true;
}

function showDiscount(quotation) {

    return quotation.show_discount === true;
}

function showGSTBreakup(quotation) {

    return quotation.show_gst_breakup === true;
}

function showItemFooter(quotation) {

    return quotation.show_item_footer === true;
}

function isGSTMerged(quotation) {

    return quotation.gst_display_mode === "MERGED";
}

function isGSTSeparate(quotation) {

    return quotation.gst_display_mode === "SEPARATE";
}

function isSplitGST(quotation) {

    return quotation.gst_mode === "CGST_SGST";
}

function isIGST(quotation) {

    return quotation.gst_mode === "IGST";
}

module.exports = {

    showMRP,

    showDiscount,

    showGSTBreakup,

    showItemFooter,

    isGSTMerged,

    isGSTSeparate,

    isSplitGST,

    isIGST
};
