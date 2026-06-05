// backend/helpers/amountInWords.js

function convertNumberToWords(number) {

    const ones = [
        "",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
        "Nine",
        "Ten",
        "Eleven",
        "Twelve",
        "Thirteen",
        "Fourteen",
        "Fifteen",
        "Sixteen",
        "Seventeen",
        "Eighteen",
        "Nineteen"
    ];

    const tens = [
        "",
        "",
        "Twenty",
        "Thirty",
        "Forty",
        "Fifty",
        "Sixty",
        "Seventy",
        "Eighty",
        "Ninety"
    ];

    function convertBelowThousand(num) {

        let word = "";

        if (num >= 100) {

            word +=
                ones[Math.floor(num / 100)] +
                " Hundred ";

            num %= 100;
        }

        if (num >= 20) {

            word +=
                tens[Math.floor(num / 10)] +
                " ";

            num %= 10;
        }

        if (num > 0) {

            word +=
                ones[num] +
                " ";
        }

        return word.trim();
    }

    if (number === 0) {

        return "Zero Rupees Only";
    }

    let result = "";

    const crore =
        Math.floor(number / 10000000);

    number %= 10000000;

    const lakh =
        Math.floor(number / 100000);

    number %= 100000;

    const thousand =
        Math.floor(number / 1000);

    number %= 1000;

    const hundred =
        number;

    if (crore) {

        result +=
            convertBelowThousand(crore) +
            " Crore ";
    }

    if (lakh) {

        result +=
            convertBelowThousand(lakh) +
            " Lakh ";
    }

    if (thousand) {

        result +=
            convertBelowThousand(thousand) +
            " Thousand ";
    }

    if (hundred) {

        result +=
            convertBelowThousand(hundred);
    }

    return (
        result.trim() +
        " Rupees Only"
    );
}

module.exports = {
    convertNumberToWords
};