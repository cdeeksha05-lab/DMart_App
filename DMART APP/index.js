var express = require('express');
var app = express();

var productRouter = require('./products');
var customerRouter = require('./customer');
var employeeRouter = require('./employee');
var paymentRouter = require('./payment');

app.use('/products', productRouter);
app.use('/customer', customerRouter);
app.use('/employee', employeeRouter);
app.use('/payment', paymentRouter);

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});