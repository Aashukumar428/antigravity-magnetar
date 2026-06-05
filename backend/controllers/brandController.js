const brandService =
require("../services/brandService");

exports.getBrands = async (req, res) => {

    try {

        const data =
        await brandService.getAllBrands();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createBrand = async (req, res) => {

    try {

        const data =
        await brandService.createBrand(
            req.body
        );

        res.status(201).json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateBrand = async (req, res) => {

    try {

        const data =
        await brandService.updateBrand(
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

exports.deleteBrand = async (req, res) => {

    try {

        const data =
        await brandService.deleteBrand(
            req.params.id
        );

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};