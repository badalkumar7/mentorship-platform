const express = require("express");
const app = express();

const port = 8000;

app.get("/",(req,res)=>{
    res.send("working");
})

app.listen(port,(req,res)=>{
    console.log("app is listening on 800");
})