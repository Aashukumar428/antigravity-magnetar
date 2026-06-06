const pool =
require("../config/db");

exports.getAllSalesOrders =
async () => {

    const result =
    await pool.query(
    `
    SELECT *
    FROM sales_orders
    ORDER BY sales_order_id DESC
    `
    );

    return result.rows;
};

exports.getSalesOrderById =
async (id) => {

    const salesOrder =
    await pool.query(
    `
    SELECT *
    FROM sales_orders
    WHERE sales_order_id = $1
    `,
    [id]
    );

    const items =
    await pool.query(
    `
    SELECT *
    FROM sales_order_items
    WHERE sales_order_id = $1
    `,
    [id]
    );

    return {

        salesOrder:
        salesOrder.rows[0],

        items:
        items.rows
    };
};

exports.createSalesOrder =
async (data) => {

    console.log(
        "SALES ORDER REQUEST:",
        data
    );

    return {
        success: true,
        message:
        "Sales Order Engine Placeholder"
    };
};
