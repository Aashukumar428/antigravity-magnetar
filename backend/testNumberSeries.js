const {
    generateNumber
}
=
require("./helpers/numberSeries");

async function test() {

    const number =
        await generateNumber(
            1,
            "QUOTATION"
        );

    console.log(number);
}

test();