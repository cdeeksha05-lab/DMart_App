var express = require('express');
var router = express.Router();
router.get('/', (req, res) => {
    const customerInfo = [
        {
            custId: "C101",
            custName: "Vikas Bhagat",
            custAddress: "KR Puram",
            custPhone: 88776665
        },
        {
            custId: "C102",
            custName: "Rahul Sharma",
            custAddress: "Whitefield",
            custPhone: 9876543210
        },
        {
            custId: "C103",
            custName: "Priya Singh",
            custAddress: "Marathahalli",
            custPhone: 9876501234
        },
        {
            custId: "C104",
            custName: "Sneha Reddy",
            custAddress: "BTM Layout",
            custPhone: 9988776655
        },
        {
            custId: "C105",
            custName: "Arjun Kumar",
            custAddress: "Indiranagar",
            custPhone: 9123456789
        },
        {
            custId: "C106",
            custName: "Anjali Verma",
            custAddress: "Electronic City",
            custPhone: 9012345678
        },
        {
            custId: "C107",
            custName: "Kiran Rao",
            custAddress: "Yelahanka",
            custPhone: 9988123456
        },
        {
            custId: "C108",
            custName: "Megha Patel",
            custAddress: "Jayanagar",
            custPhone: 9090909090
        },
        {
            custId: "C109",
            custName: "Rohit Das",
            custAddress: "Hebbal",
            custPhone: 9871234567
        },
        {
            custId: "C110",
            custName: "Pooja Nair",
            custAddress: "Banashankari",
            custPhone: 9765432109
        }
    ];

    res.send(customerInfo);

});

module.exports = router;