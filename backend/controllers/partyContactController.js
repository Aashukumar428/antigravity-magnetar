const partyContactService = require("../services/partyContactService");

exports.getContacts = async (req, res) => {
    try {
        res.json(await partyContactService.getAllContacts());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getContact = async (req, res) => {
    try {
        res.json(
            await partyContactService.getContactById(
                req.params.id
            )
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createContact = async (req, res) => {
    try {
        res.status(201).json(
            await partyContactService.createContact(
                req.body
            )
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateContact = async (req, res) => {
    try {
        res.json(
            await partyContactService.updateContact(
                req.params.id,
                req.body
            )
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        res.json(
            await partyContactService.deleteContact(
                req.params.id
            )
        );
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};