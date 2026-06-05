const sacService =
require("../services/sacService");

exports.getSac = async (req, res) => {

    try {

        const data =
        await sacService.getAllSac();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createSac = async (req, res) => {

    try {

        const data =
        await sacService.createSac(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateSac = async (req, res) => {

    try {

        const data =
        await sacService.updateSac(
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

exports.deleteSac = async (req, res) => {

    try {

        const data =
        await sacService.deleteSac(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};