const jwt =
require("jsonwebtoken");

exports.authenticate =
(
    req,
    res,
    next
) => {

    try {

        const authHeader =
        req.headers.authorization;

        if(
            !authHeader
        ){
            return res
            .status(401)
            .json({
                success: false,
                error: "Token required"
            });
        }

        const token =
        authHeader.replace(
            "Bearer ",
            ""
        );

        const decoded =
        jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user =
        decoded;

        next();

    } catch(error){

        return res
        .status(401)
        .json({
            success: false,
            error: "Invalid token"
        });
    }
};