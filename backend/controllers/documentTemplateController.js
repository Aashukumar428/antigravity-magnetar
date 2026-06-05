const documentTemplateService =
require("../services/documentTemplateService");

exports.getTemplates = async (req,res) => {

    try {

        const data =
        await documentTemplateService
        .getAllTemplates();

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getTemplateById =
async (req,res) => {

    try {

        const data =
        await documentTemplateService
        .getTemplateById(
            req.params.id
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.createTemplate =
async (req,res) => {

    try {

        const data =
        await documentTemplateService
        .createTemplate(
            req.body
        );

        res.status(201).json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateTemplate =
async (req,res) => {

    try {

        const data =
        await documentTemplateService
        .updateTemplate(
            req.params.id,
            req.body
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};

exports.deleteTemplate =
async (req,res) => {

    try {

        const data =
        await documentTemplateService
        .deleteTemplate(
            req.params.id
        );

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};