const partyGstService =
require("../services/partyGstService");

exports.getProfiles = async (req,res) => {
    try{
        res.json(
            await partyGstService.getAllGstProfiles()
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.getProfile = async (req,res) => {
    try{
        res.json(
            await partyGstService.getGstProfileById(
                req.params.id
            )
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.createProfile = async (req,res) => {
    try{
        res.status(201).json(
            await partyGstService.createGstProfile(
                req.body
            )
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.updateProfile = async (req,res) => {
    try{
        res.json(
            await partyGstService.updateGstProfile(
                req.params.id,
                req.body
            )
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.deleteProfile = async (req,res) => {
    try{
        res.json(
            await partyGstService.deleteGstProfile(
                req.params.id
            )
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};