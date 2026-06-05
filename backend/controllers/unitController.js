const unitService =
require("../services/unitService");

exports.getUnits = async (req,res) => {

    try{

        res.json(
            await unitService.getAllUnits()
        );

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }
};

exports.getUnit = async (req,res) => {

    try{

        res.json(
            await unitService.getUnitById(
                req.params.id
            )
        );

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }
};

exports.createUnit = async (req,res) => {

    try{

        res.status(201).json(
            await unitService.createUnit(
                req.body
            )
        );

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }
};

exports.updateUnit = async (req,res) => {

    try{

        res.json(
            await unitService.updateUnit(
                req.params.id,
                req.body
            )
        );

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }
};

exports.deleteUnit = async (req,res) => {

    try{

        res.json(
            await unitService.deleteUnit(
                req.params.id
            )
        );

    }catch(error){

        res.status(500).json({
            error:error.message
        });

    }
};