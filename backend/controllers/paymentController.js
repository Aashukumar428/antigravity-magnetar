const paymentService =
require("../services/paymentService");

exports.getPayments =
async (req, res) => {

    try {

        const data =
        await paymentService.getAllPayments();

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getPaymentById =
async (req, res) => {

    try {

        const data =
        await paymentService.getPaymentById(
            req.params.id
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createPayment =
async (req, res) => {

    try {

        const data =
        await paymentService.createPayment(
            req.body
        );

        res.status(201).json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};