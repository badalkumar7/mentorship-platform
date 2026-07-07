const express = require("express");
const connectDB = require("./config/db");
const config = require("./config/config");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/",(req,res)=>{
    res.send("working");
})

app.use((req,res)=>{
    res.status(404).json({error:"Route not found"});
});


connectDB().then(()=>{
    app.listen(config.port,()=>{
    console.log(`listening on port ${config.port}`);
    });
})
.catch((err)=>{
    console.error("Failed to start server due to DB connection error:",err.message);
});