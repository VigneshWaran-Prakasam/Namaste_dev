const validator = require("validator");
const validate=async function(data){
    // when ever  the data come in payload dont belive, better way validate the incoming
    //payload 
    let {firstName,lastName,emailId,password}=data;
    if(!firstName || !lastName){
        throw new Error("Name is not Valid!");
    }
    else if(firstName.length <4 && firstName.length >40 ){
        throw new Error("please give Prepare Name!");
    }
    else if(!validator.isEmail(emailId)){
        throw new Error ("Email Id is Invalid!");
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error ("please Enter strong password!");
    }

}

const profileValidation = async function(data){
const isAllowedToEditField = ["firstName","lastName","age","skill","about","gender","photoUrl"];
const allowedFields= Object.keys(data).every((k)=>isAllowedToEditField.includes(k));
return allowedFields;


}
module.exports={validate,profileValidation};
