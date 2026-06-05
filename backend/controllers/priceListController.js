const priceListService =
require("../services/priceListService");

exports.getPriceLists = async (req, res) => {

    try {

        const data =
        await priceListService.getAllPriceLists();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createPriceList = async (req, res) => {

    try {

        const data =
        await priceListService.createPriceList(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updatePriceList = async (req, res) => {

    try {

        const data =
        await priceListService.updatePriceList(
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

exports.deletePriceList = async (req, res) => {

    try {

        const data =
        await priceListService.deletePriceList(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};