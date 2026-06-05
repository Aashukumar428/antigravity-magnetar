const pool = require("../config/db");

exports.getAllTemplates = async () => {

    const result = await pool.query(`
        SELECT *
        FROM document_templates
        ORDER BY template_id
    `);

    return result.rows;
};

exports.getTemplateById = async (id) => {

    const template = await pool.query(`
        SELECT *
        FROM document_templates
        WHERE template_id = $1
    `,[id]);

    const settings = await pool.query(`
        SELECT *
        FROM document_template_settings
        WHERE template_id = $1
    `,[id]);

    const assets = await pool.query(`
        SELECT *
        FROM document_template_assets
        WHERE template_id = $1
        ORDER BY display_order
    `,[id]);

    const sections = await pool.query(`
        SELECT *
        FROM document_template_sections
        WHERE template_id = $1
        ORDER BY display_order
    `,[id]);

    const columns = await pool.query(`
        SELECT *
        FROM document_template_columns
        WHERE template_id = $1
        ORDER BY display_order
    `,[id]);

    const terms = await pool.query(`
        SELECT *
        FROM document_template_terms
        WHERE template_id = $1
        ORDER BY display_order
    `,[id]);

    return {
        template: template.rows[0],
        settings: settings.rows,
        assets: assets.rows,
        sections: sections.rows,
        columns: columns.rows,
        terms: terms.rows
    };
};

exports.createTemplate = async (data) => {

    const {
        company_id,
        template_name,
        document_type,
        description,
        is_default
    } = data;

    const result = await pool.query(`
        INSERT INTO document_templates
        (
            company_id,
            template_name,
            document_type,
            description,
            is_default
        )
        VALUES
        ($1,$2,$3,$4,$5)
        RETURNING *
    `,
    [
        company_id,
        template_name,
        document_type,
        description,
        is_default || false
    ]);

    return result.rows[0];
};

exports.updateTemplate = async (
    id,
    data
) => {

    const {
        template_name,
        document_type,
        description,
        is_default,
        status
    } = data;

    const result = await pool.query(`
        UPDATE document_templates
        SET
            template_name = $1,
            document_type = $2,
            description = $3,
            is_default = $4,
            status = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE template_id = $6
        RETURNING *
    `,
    [
        template_name,
        document_type,
        description,
        is_default,
        status,
        id
    ]);

    return result.rows[0];
};

exports.deleteTemplate = async (id) => {

    const result = await pool.query(`
        DELETE FROM document_templates
        WHERE template_id = $1
        RETURNING *
    `,
    [id]);

    return result.rows[0];
};