const hsnService =
require("../services/hsnService");

exports.getHsn = async (req, res) => {

    try {

        const data =
        await hsnService.getAllHsn();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createHsn = async (req, res) => {

    try {

        const data =
        await hsnService.createHsn(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateHsn = async (req, res) => {

    try {

        const data =
        await hsnService.updateHsn(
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

exports.deleteHsn = async (req, res) => {

    try {

        const data =
        await hsnService.deleteHsn(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};