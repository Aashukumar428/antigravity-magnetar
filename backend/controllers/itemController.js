const itemService =
require("../services/itemService");

exports.getItems = async (req, res) => {

    try {

        const data =
        await itemService.getAllItems();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createItem = async (req, res) => {

    try {

        const data =
        await itemService.createItem(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateItem = async (req, res) => {

    try {

        const data =
        await itemService.updateItem(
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

exports.deleteItem = async (req, res) => {

    try {

        const data =
        await itemService.deleteItem(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};