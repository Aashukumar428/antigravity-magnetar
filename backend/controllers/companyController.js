const pool = require("../config/db");

exports.getCompanies = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM companies ORDER BY company_id"
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

exports.createCompany = async (req, res) => {
    try {
        const { company_name } = req.body;

        const result = await pool.query(
            `
            INSERT INTO companies(company_name)
            VALUES($1)
            RETURNING *
            `,
            [company_name]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};