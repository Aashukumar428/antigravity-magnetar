const quotationService =
require("../services/quotationService");

exports.getQuotations =
async (req, res) => {

    try {

        const data =
        await quotationService.getAllQuotations();

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getQuotationById =
async (req, res) => {

    try {

        const data =
        await quotationService.getQuotationById(
            req.params.id
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createQuotation =
async (req, res) => {

    try {

        const data =
        await quotationService.createQuotation(
            req.body
        );

        res.status(201).json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.convertToSalesOrder =
async (req, res) => {

    try {

        const data =
        await quotationService.convertToSalesOrder(
            req.params.id
        );

        res.status(201).json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.deleteQuotation =
async (req, res) => {

    try {

        const data =
        await quotationService.deleteQuotation(
            req.params.id
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};