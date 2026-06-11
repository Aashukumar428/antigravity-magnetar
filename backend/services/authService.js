const pool =
require("../config/db");

const bcrypt =
require("bcryptjs");

const jwt =
require("jsonwebtoken");

exports.login =
async (
    username,
    password
) => {

    const result =
    await pool.query(
    `
    SELECT
        u.user_id,
        u.full_name,
        u.username,
        u.email,
        u.password_hash,
        r.role_name
    FROM users u
    LEFT JOIN roles r
        ON u.role_id = r.role_id
    WHERE u.username = $1
    AND u.status = 'ACTIVE'
    `,
    [username]
    );

    if(
        result.rows.length === 0
    ){
        throw new Error(
            "Invalid username or password"
        );
    }

    const user =
    result.rows[0];

    const passwordMatch =
    bcrypt.compareSync(
        password,
        user.password_hash
    );

    if(!passwordMatch){
        throw new Error(
            "Invalid username or password"
        );
    }

    const token =
    jwt.sign(
        {
            user_id:
            user.user_id,

            username:
            user.username,

            role:
            user.role_name
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "24h"
        }
    );

    return {
        success: true,

        token,

        user: {
            user_id:
            user.user_id,

            full_name:
            user.full_name,

            username:
            user.username,

            email:
            user.email,

            role:
            user.role_name
        }
    };
};