const documentPreviewService =
require(
"../services/documentPreviewService"
);

exports.getQuotationPreview =
async (req,res) => {

    try {

        const data =
        await documentPreviewService
        .getQuotationPreview(
            req.params.id
        );

        res.json(data);

    }
    catch(error){

        res.status(500).json({
            error:error.message
        });
    }
};

exports.getInvoicePreview =
async (req,res) => {

    try {

        const data =
        await documentPreviewService
        .getInvoicePreview(
            req.params.id
        );

        res.json(data);

    }
    catch(error){

        res.status(500).json({
            error:error.message
        });
    }
};