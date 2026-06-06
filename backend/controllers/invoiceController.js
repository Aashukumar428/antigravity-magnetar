const invoiceService =
require("../services/invoiceService");

exports.convertToInvoice =
async (req, res) => {

    try {

        const data =
        await invoiceService.convertToInvoice(
            req.params.id,
            req.body
        );

        res.status(201).json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};