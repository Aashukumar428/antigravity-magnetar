const salesOrderService =
require("../services/salesOrderService");

exports.getSalesOrders =
async (req, res) => {

    try{

        const result =
        await salesOrderService
        .getAllSalesOrders();

        res.json(result);
    }
    catch(error){

        res.status(500).json({
            error:
            error.message
        });
    }
};

exports.getSalesOrderById =
async (req, res) => {

    try{

        const result =
        await salesOrderService
        .getSalesOrderById(
            req.params.id
        );

        res.json(result);
    }
    catch(error){

        res.status(500).json({
            error:
            error.message
        });
    }
};

exports.createSalesOrder =
async (req, res) => {

    try{

        const result =
        await salesOrderService
        .createSalesOrder(
            req.body
        );

        res
        .status(201)
        .json(result);
    }
    catch(error){

        res.status(500).json({
            error:
            error.message
        });
    }
};
