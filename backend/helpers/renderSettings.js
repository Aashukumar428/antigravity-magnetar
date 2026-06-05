exports.getRenderSettings =
(
    quotation,
    items
) => {

    const showMRP =
    items.some(
        item =>
        Number(
            item.mrp_snapshot || 0
        ) > 0
    );

    const showDiscount =
    items.some(
        item =>
        Number(
            item.discount || 0
        ) > 0
    );

    return {

        showMRP,

        showDiscount,

        gstMode:
        quotation.gst_display_mode
        ||
        "SEPARATE"
    };
};
