const partyAddressService =
require("../services/partyAddressService");

exports.getAddresses = async (req,res) => {
    try {
        res.json(
            await partyAddressService.getAllAddresses()
        );
    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.getAddress = async (req,res) => {
    try {
        res.json(
            await partyAddressService.getAddressById(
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

exports.createAddress = async (req,res) => {
    try {
        res.status(201).json(
            await partyAddressService.createAddress(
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

exports.updateAddress = async (req,res) => {
    try {
        res.json(
            await partyAddressService.updateAddress(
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

exports.deleteAddress = async (req,res) => {
    try {
        res.json(
            await partyAddressService.deleteAddress(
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