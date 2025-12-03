
const auth = require("./middleware/auth");
const User= require("./models/user.model");
//  const {getJWT}= require("./models/user.model");
//  const verifyPassword = require("./models/user.model");
const bcrypt = require("bcrypt");
const validate = require("./utils/validation");
const express = require("express");
const db = require("./config/database");

const app = express();
app.use(express.json());



app.post("/signup", async(req,res) => {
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

app.post("/login",async(req,res)=>{
    try{
        let {emailId,password}= req.body;  
        console.log(emailId,password);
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




db().then(() => {
    console.log("DB is connected!");
    app.listen(3001, () => {
        console.log("server is running on PORT 3001");
    })

}).catch((err) => {

    console.log("DB is Not Connected " + err.message);
})


