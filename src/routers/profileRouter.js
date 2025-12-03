const express = require("express");
const auth = require("../middleware/auth");
const bcrypt = require("bcrypt");
const {profileValidation} = require("../utils/validation");
const profilerouter = express.Router();

profilerouter.get("/profile/view",auth,async(req,res)=>{
    try{
        const user = req.user;
    // delete the password in user objects
        delete user.password;
        res.status(200).send(user);
    }catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
});
profilerouter.post("/profile/edit",auth,async(req,res)=>{
try {
        const user = req.user;
        const data = req.body;
        let validationStatus = await profileValidation(data);
        if(!validationStatus){
            throw new Error ("Invalid Updation");
        }
        Object.keys(data).forEach((e)=> user[e]=data[e]);
        await user.save();
        res.status(200).
        json(`message :${user.firstName} is User edited Successfully! data:${user}`);

    }catch(err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
});

profilerouter.post("/profile/password",auth,async(req,res)=>{
    try{
        const user= req.user;
        const {oldPassword,newPassword}= req.body;
        const verifyOldPassword = await user.verifyPassword(oldPassword);
        if(!verifyOldPassword){
            throw new Error("Old password is not Valid!");
        };
        if(oldPassword == newPassword){
            throw new Error ("please give new Password !");
        }
        const hasPassword = await bcrypt.hash(newPassword,10);
        user.password = hasPassword;
        await user.save();
        res.cookie("token",null,{expires:new Date(Date.now())});
        res.status(200).json(`${user.firstName}  is user password  has been changed !`);

    }
    catch(err){
        console.log(`Error ${err.message}`);
        res.status(500).json(`Error : ${err.message}`);
    }
})


module.exports = profilerouter
