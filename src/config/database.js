const mongoose = require('mongoose');
const db = async function () {
     await mongoose.connect("mongodb+srv://vigneshlearining:GyFdMoeiPQJ9M4Av@vigneshlearning.zf39xrb.mongodb.net/dev_Tinder");

};
//const db1 = mongoose.connect("mongodb+srv://vigneshlearining:GyFdMoeiPQJ9M4Av@vigneshlearning.zf39xrb.mongodb.net/");

module.exports=db;