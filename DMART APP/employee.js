var express = require('express');
var router = express.Router();
router.get('/', (req, res) => {
    const employeeInfo = [
        {
            empId: "E101",
            empName: "Pooja",
            empAddress: "Jayanagar",
            empPhone: 56565433
        },
        {
            empId: "E102",
            empName: "Rahul",
            empAddress: "Whitefield",
            empPhone: 9876543210
        },
        {
            empId: "E103",
            empName: "Sneha",
            empAddress: "Indiranagar",
            empPhone: 9123456789
        },
        {
            empId: "E104",
            empName: "Arjun",
            empAddress: "BTM Layout",
            empPhone: 9988776655
        },
        {
            empId: "E105",
            empName: "Priya",
            empAddress: "Electronic City",
            empPhone: 9012345678
        },
        {
            empId: "E106",
            empName: "Kiran",
            empAddress: "Yelahanka",
            empPhone: 9090909090
        },
        {
            empId: "E107",
            empName: "Megha",
            empAddress: "Hebbal",
            empPhone: 9871234567
        },
        {
            empId: "E108",
            empName: "Rohit",
            empAddress: "Malleshwaram",
            empPhone: 9765432109
        },
        {
            empId: "E109",
            empName: "Anjali",
            empAddress: "Rajajinagar",
            empPhone: 9988112233
        },
        {
            empId: "E110",
            empName: "Vikas",
            empAddress: "Koramangala",
            empPhone: 9876501234
        }
    ];
    res.send(employeeInfo);
});
module.exports = router;
