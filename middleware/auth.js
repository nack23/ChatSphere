const jwt = require("jsonwebtoken");

let auth = (req, res, next) => {

    try {

        let token = req.cookies.token;

        let decoded = jwt.verify(
            token,
            process.env.SECRET_KEY
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.send("Please Login");

    }

};

module.exports = auth;