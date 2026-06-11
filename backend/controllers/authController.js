const authService =
require("../services/authService");

exports.login =
async (req, res) => {

    try {

        const {
            username,
            password
        } = req.body;

        const data =
        await authService.login(
            username,
            password
        );

        res.json(data);

    } catch(error){

        res.status(401).json({
            success: false,
            error: error.message
        });
    }
};