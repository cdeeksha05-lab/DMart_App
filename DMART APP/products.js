var express = require('express');
var router = express.Router();
router.get('/', (req, res) => {
    const productInfo = [
        {
            prodId: "P101",
            prodName: "Pears Face Wash",
            prodCost: 760,
            prodQty: 50
        },
        {
            prodId: "P102",
            prodName: "Dove Soap",
            prodCost: 65,
            prodQty: 120
        },
        {
            prodId: "P103",
            prodName: "Lux Soap",
            prodCost: 45,
            prodQty: 100
        },
        {
            prodId: "P104",
            prodName: "Clinic Plus Shampoo",
            prodCost: 180,
            prodQty: 75
        },
        {
            prodId: "P105",
            prodName: "Colgate Toothpaste",
            prodCost: 110,
            prodQty: 90
        },
        {
            prodId: "P106",
            prodName: "Nivea Cream",
            prodCost: 250,
            prodQty: 60
        },
        {
            prodId: "P107",
            prodName: "Dettol Handwash",
            prodCost: 150,
            prodQty: 80
        },
        {
            prodId: "P108",
            prodName: "Himalaya Face Wash",
            prodCost: 210,
            prodQty: 45
        },
        {
            prodId: "P109",
            prodName: "Sunsilk Shampoo",
            prodCost: 320,
            prodQty: 70
        },
        {
            prodId: "P110",
            prodName: "Vaseline Lotion",
            prodCost: 290,
            prodQty: 55
        }
    ];
    res.send(productInfo);
});
module.exports = router;