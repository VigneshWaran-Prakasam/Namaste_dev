const express = require("express");
const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const validate = require('../utils/validation');
const authrouter = express.Router();
const auth = require("../middleware/auth");

authrouter.post("/signup", async(req,res) => {
    try {
        let data = req.body;
        const {password,emailId}=data;
        await validate(data);
        let checkUser = await User.find({emailId});
        if(checkUser.length > 1){
            throw new Error("User alreday Exists !");
        };
        const hasPassword = await bcrypt.hash(password,10);
        const user = new User({
            firstName:data.firstName,
            lastName:data.lastName,
            emailId:data.emailId,
            password:hasPassword,
            age:data.age,
            gender:data.gender,
            photoUrl:data.photoUrl,
            skill:data.skill,
            about:data.about
        });
      
        await user.save();
        console.log(user);

        res.status(200).send(`${user.firstName} this user is added Successfully !`);

    } catch (err) {
        console.log("Error " + err.message);
        res.status(500).json(`Error :${err.message}`);
    }
})
authrouter.post("/login",async(req,res)=>{
    try{
        let {emailId,password}= req.body;  
        let checkUser = await User.findOne({emailId});
        if(!checkUser){
            throw new Error("Email Id is not valid!");
        };
        let checkPassword = await checkUser.verifyPassword(password);
        if(!checkPassword){
              throw new Error("Password is not Valid!");
        };
        let token = await checkUser.getJWT();
        res.cookie("token",token);
        res.status(200).send("Login Successfully !");        
    }catch(err){
        console.log(err.message);
        res.status(500).json(err.message);
    }
   
    
})

authrouter.post("/logout",auth,async(req,res)=>{
    try{
       res.cookie("token",null,{expires:new Date(Date.now())});
       res.status(200).send("logout successfully !");

    }catch(err){
        console.log(err.message);
        res.status(500).json(err.message);
    }
   
    
})
module.exports=authrouter;