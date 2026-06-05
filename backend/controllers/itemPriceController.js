const itemPriceService =
require("../services/itemPriceService");

exports.getItemPrices = async (req, res) => {

    try {

        const data =
        await itemPriceService.getAllItemPrices();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createItemPrice = async (req, res) => {

    try {

        const data =
        await itemPriceService.createItemPrice(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateItemPrice = async (req, res) => {

    try {

        const data =
        await itemPriceService.updateItemPrice(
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

exports.deleteItemPrice = async (req, res) => {

    try {

        const data =
        await itemPriceService.deleteItemPrice(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};