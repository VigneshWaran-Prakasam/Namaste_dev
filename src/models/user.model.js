const mongoose= require("mongoose");
const jwt = require('jsonwebtoken');
const validator = require('validator');
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:4,
        maxLength:20
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Email id is not valid!",+emailId);
            }
        }
    },
    password:{
        type:String,
        required:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("please provide Strong Password " +value)
            }
        }

    },
    age:{
        type:Number,
        min:18
    },
    gender:{
        type:String,
        validate(value){
            if(!["male","female","other"].includes(value)){
                throw new Error("invalid gender");
            }
        }
    },
    photoUrl:{
        type:String,
        validate(value){
            if(!validator.isURL(value)){
                throw new Error ("Invalid Url" + value);
            }
        }

    },
    skill:{
        type:Array
    },
    about:{
        type:String
    }
},{timestamps:true,versionKey: false});

userSchema.methods.getJWT= async function(){
    const user = this;
    const {_id,emailId,password}=user;
   let token = await jwt.sign({_id,emailId,password}, "V2i8g0n8", { expiresIn: "1d" });
   return token;

}
userSchema.methods.verifyPassword = async function(uiPassword) {
    const user= this;
    const password = user.password;
    const  ishasPassword = await bcrypt.compare(uiPassword,password);
    return ishasPassword;

}


const userModel =mongoose.model("user",userSchema);
module.exports= userModel;