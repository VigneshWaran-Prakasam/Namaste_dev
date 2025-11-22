const express = require("express");
const app =express();

// app.get("/",(req,res)=>{
//     res.send("Welcome Vignesh!");
// });


// app.get("/home",(req,res)=>{
//     res.send("Hello world!")
// })
// app.get("/user/:id",(req,res)=>{
//     console.log(req.params);
//     res.send(req.params);
// })
// app.get("/namelist",(req,res)=>{
//     console.log(req.query);
//     res.send({
//         "name":"Vignesh",
//         "age":23
//     })
// })

app.use("/user",(req,res,next)=>{
    console.log("handling the route user!");
 
    
   
},(req,res)=>{
    console.log("router1")
        next();    
    res.send("response1")
})

app.listen(3001,()=>{
    console.log("server is running on PORT 3001");
})