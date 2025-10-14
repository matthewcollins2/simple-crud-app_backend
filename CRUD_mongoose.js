const express = require('express');
const mongoose = require('mongoose');
const Admin = require('./models/admin.model');
const adminRoute = require("./routes/admin.route.js")

const app = express();

//middleware
app.use(express.json());
//app.use(express.urlencoded({extended: false}));

//routes
app.use('/api/admins', adminRoute);

app.get('/', (req, res) => {
    res.send("Hello for Node API Server Updated");
});

const PORT = 3000;

const uri = "mongodb+srv://matthewcollins2_db_user:DnGR5NftL0oywZbt@cluster0.ktyohze.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
.then(() =>{
    console.log("Connected to MongoDB database!");
})
.catch((err) => {
    console.error("Connection FAILED: ", err.message);
});

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});