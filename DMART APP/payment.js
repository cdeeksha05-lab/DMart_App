var express = require('express');
var router = express.Router();
router.get('/', (req, res) => {
     const paymentInfo = [{
            payment_id: "PAY101",
            customer_id: "C101",
            product_id: "P101",
            payment_mode: "UPI",
            amount: 760
        },
        {
            payment_id: "PAY102",
            customer_id: "C102",
            product_id: "P103",
            payment_mode: "Cash",
            amount: 95
        },
        {
            payment_id: "PAY103",
            customer_id: "C103",
            product_id: "P105",
            payment_mode: "Credit Card",
            amount: 250
        },
        {
            payment_id: "PAY104",
            customer_id: "C104",
            product_id: "P108",
            payment_mode: "Debit Card",
            amount: 210
        },
        {
            payment_id: "PAY105",
            customer_id: "C105",
            product_id: "P110",
            payment_mode: "Net Banking",
            amount: 290
        },
        {
            payment_id: "PAY106",
            customer_id: "C106",
            product_id: "P102",
            payment_mode: "UPI",
            amount: 65
        },
        {
            payment_id: "PAY107",
            customer_id: "C107",
            product_id: "P104",
            payment_mode: "Cash",
            amount: 180
        },
        {
            payment_id: "PAY108",
            customer_id: "C108",
            product_id: "P106",
            payment_mode: "Credit Card",
            amount: 250
        },
        {
            payment_id: "PAY109",
            customer_id: "C109",
            product_id: "P107",
            payment_mode: "Debit Card",
            amount: 150
        },
        {
            payment_id: "PAY110",
            customer_id: "C110",
            product_id: "P109",
            payment_mode: "UPI",
            amount: 320
        },
     ]
        res.send(paymentInfo);
    });
module.exports = router;