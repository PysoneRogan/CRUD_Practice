const express = require('express');
const mongoose = require('mongoose');
const app = express();
const productRoute = require('./routes/product.route')
const Product = require('../CRUD Practice  MEN Stack/models/product.model');

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}));

//Routes
app.use("/api/products", productRoute);

//Home Page
app.get('/', (req, res) => {
    res.send("Home Page");
    console.log("Home Page is being displayed in browser")
});

mongoose.connect("mongodb://CRUD_sample:odpY2lDRZpUURhkh@ac-4rytlmm-shard-00-00.uircmb8.mongodb.net:27017,ac-4rytlmm-shard-00-01.uircmb8.mongodb.net:27017,ac-4rytlmm-shard-00-02.uircmb8.mongodb.net:27017/?ssl=true&replicaSet=atlas-29br4c-shard-0&authSource=admin&retryWrites=true&w=majority")
    // mongoose.connect("mongodb://127.0.0.1:27017")
    .then(() => {
        console.log("DB Connected");
        app.listen(3000, () => {
            console.log("Server is running...")
        });
    })
    .catch((err) => {
        console.log("Connection Failed: ", err);
    });