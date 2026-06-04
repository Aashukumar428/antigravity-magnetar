const partyService = require("../services/partyService");

exports.getParties = async (req, res) => {
    try {

        const parties = await partyService.getAllParties();

        res.json(parties);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

exports.getParty = async (req, res) => {

    try {

        const party = await partyService.getPartyById(
            req.params.id
        );

        res.json(party);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

exports.createParty = async (req, res) => {

    try {

        const party =
            await partyService.createParty(req.body);

        res.status(201).json(party);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

exports.updateParty = async (req, res) => {

    try {

        const party =
            await partyService.updateParty(
                req.params.id,
                req.body
            );

        res.json(party);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

exports.deleteParty = async (req, res) => {

    try {

        const party =
            await partyService.deactivateParty(
                req.params.id
            );

        res.json(party);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};