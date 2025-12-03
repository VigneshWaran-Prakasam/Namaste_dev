const JWT = require('jsonwebtoken');
const User=require("../models/user.model");


const userAuth = (async (req, res, next) => {
    try {
        let cookie = req.cookies;
        if (!cookie.token) {
            throw new Error('Invalid Token!')
        }
        const decoded = await JWT.verify(cookie.token, "V2i8g0n8");
        const user = await User.findById({ _id: decoded._id });
        if (!user) {
            throw new Error("User does not exists !");
        }
        req.user=user;
        next();
    } catch (err) {
        console.log(err.message);
        res.status(200).send(err.message);
    }

});
module.exports = userAuth