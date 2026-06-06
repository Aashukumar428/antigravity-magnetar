const renderService =
require(
"../services/renderService"
);

exports.renderQuotation =
async (req,res) => {

    try {

        const html =
        await renderService
        .renderQuotation(
            req.params.id
        );

        res.send(html);

    }
    catch(error){

        res.status(500).send(
            error.message
        );
    }
};

exports.renderInvoice =
async (req,res) => {

    try {

        const html =
        await renderService
        .renderInvoice(
            req.params.id
        );

        res.send(html);

    }
    catch(error){

        res.status(500).send(
            error.message
        );
    }
};