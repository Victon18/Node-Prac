const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require('method-override');
const ejsMate = require("ejs-mate");
const passport = require("passport");
app.engine("ejs",ejsMate);
app.set("view engine","ejs");
app.get('/',(req,res)=>{
    res.render("home");
    console.log("Working")
})

const PORT = 5000;
app.listen(PORT,()=>{
    console.log("server run at port ",PORT);
})
