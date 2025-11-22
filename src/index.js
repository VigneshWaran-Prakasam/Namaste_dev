const express = require("express");
const app =express();

app.get("/",(req,res)=>{
    res.send("Welcome Vignesh!");
});


app.get("/home",(req,res)=>{
    res.send("Hello world!")
})

app.listen(3001,()=>{
    console.log("server is running on PORT 3001");
})