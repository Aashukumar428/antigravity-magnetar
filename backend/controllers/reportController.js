const reportService =
require("../services/reportService");

exports.getOutstandingReport =
async (req, res) => {

    try {

        const data =
        await reportService.getOutstandingReport();

        res.json(data);

    } catch(error){

        res.status(500).json({
            error: error.message
        });
    }
};