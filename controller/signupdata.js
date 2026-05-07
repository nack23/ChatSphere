const bcrypt = require("bcrypt");

let data = require("../model/signup-schema");

let signup_data = async (req, res) => {

    try {

        let { username, email, password } = req.body;

        // check username

        let user = await data.findOne({ username });

        if (user) {

            return res.send(

                "<script>alert('Username Already Exists'); window.location='/signup';</script>"

            );

        }

        // check email

        let emailcheck = await data.findOne({ email });

        if (emailcheck) {

            return res.send(

                "<script>alert('Email Already Registered'); window.location='/signup';</script>"

            );

        }

        // hash password

        let hash_password = await bcrypt.hash(
            password,
            10
        );

        let mydata = {

            username,
            email,
            password: hash_password

        };

        // save db

        await data.insertMany(mydata);

        // success popup

        return res.send(

            "<script>alert('Signup Successful'); window.location='/login';</script>"

        );

    } catch (error) {

        console.log(error);

        return res.send(

            "<script>alert('Something Went Wrong'); window.location='/signup';</script>"

        );

    }

};

module.exports = signup_data;