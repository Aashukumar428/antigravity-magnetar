function showMRP(
    quotation
){
    return quotation.show_mrp === true;
}

function showDiscount(
    quotation
){
    return quotation.show_discount === true;
}

function showGSTBreakup(
    quotation
){
    return quotation.show_gst_breakup === true;
}

function showItemFooter(
    quotation
){
    return quotation.show_item_footer === true;
}

function isMergedGST(
    quotation
){
    return (
        quotation.gst_display_mode ===
        "MERGED"
    );
}

function isSeparateGST(
    quotation
){
    return (
        quotation.gst_display_mode ===
        "SEPARATE"
    );
}

function isSplitGST(
    quotation
){
    return (
        quotation.gst_display_mode ===
        "SPLIT"
    );
}

function isCombinedGST(
    quotation
){
    return (
        quotation.gst_display_mode ===
        "COMBINED"
    );
}

function isIGST(
    quotation
){
    return (
        quotation.gst_mode ===
        "IGST"
    );
}

module.exports = {

    showMRP,

    showDiscount,

    showGSTBreakup,

    showItemFooter,

    isMergedGST,

    isSeparateGST,

    isSplitGST,

    isCombinedGST,

    isIGST
};