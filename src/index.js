const auth = require("./middleware/auth");
const express = require("express");
const db = require("./config/database");
const authrouter =require("./routers/authRouter");
const profilerouter = require("./routers/profileRouter");

const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/",authrouter);
app.use("/",profilerouter);

db().then(() => {
    console.log("DB is connected!");
    app.listen(3001, () => {
        console.log("server is running on PORT 3001");
    })

}).catch((err) => {

    console.log("DB is Not Connected " + err.message);
})


