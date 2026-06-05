const customerPricingService =
require("../services/customerPricingService");

exports.getCustomerPrices = async (req, res) => {

    try {

        const data =
        await customerPricingService.getAllCustomerPrices();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createCustomerPrice = async (req, res) => {

    try {

        const data =
        await customerPricingService.createCustomerPrice(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateCustomerPrice = async (req, res) => {

    try {

        const data =
        await customerPricingService.updateCustomerPrice(
            req.params.id,
            req.body
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.deleteCustomerPrice = async (req, res) => {

    try {

        const data =
        await customerPricingService.deleteCustomerPrice(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};