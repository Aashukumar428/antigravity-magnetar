const pool = require("../config/db");

async function generateNumber(
    companyId,
    documentType
) {

    const client = await pool.connect();

    try {

        await client.query("BEGIN");

        const result = await client.query(
            `
            SELECT *
            FROM number_series
            WHERE company_id = $1
            AND document_type = $2
            FOR UPDATE
            `,
            [
                companyId,
                documentType
            ]
        );

        if(result.rows.length === 0){

            throw new Error(
                "Number Series Not Found"
            );
        }

        const series = result.rows[0];

        const nextNumber =
            Number(series.current_number) + 1;

        await client.query(
            `
            UPDATE number_series
            SET current_number = $1
            WHERE series_id = $2
            `,
            [
                nextNumber,
                series.series_id
            ]
        );

        await client.query("COMMIT");

        const paddedNumber =
            String(nextNumber).padStart(
                series.padding_length,
                "0"
            );

        const documentNumber =
            `${series.prefix}-${series.financial_year_format}-${paddedNumber}`;

        return documentNumber;

    }
    catch(error){

        await client.query("ROLLBACK");

        throw error;
    }
    finally{

        client.release();
    }
}

module.exports = {
    generateNumber
};