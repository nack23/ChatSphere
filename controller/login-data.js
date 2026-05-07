let data = require("../model/signup-schema");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
let logindata = async (req, res) => {

    try {

        let { email, password } = req.body;

        // find user

        let user = await data.findOne({ email });

        // user not found

        if (!user) {

            return res.send("User Not Found");

        }

        // compare password

        let match = await bcrypt.compare(
            password,
            user.password
        );

        if (match) {

            // create token

            let token = jwt.sign(

                {
                    id: user._id,
                    email: user.email,
                    username:user.username
                },

                 process.env.SECRET_KEY,

                {
                    expiresIn: "1d"
                }

            );

            // send cookie

            res.cookie("token", token);

            return res.redirect("/dashboard");

        }

        return res.send(
            "Please Enter Correct Password"
        );

    } catch (error) {

        console.log(error);

        return res.send("Error Aa Gya");

    }

};

module.exports = logindata;