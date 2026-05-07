const userdata = require(
   "../model/signup-schema"
);

let dashboard = async (req, res) => {

    // all users

    let users = await userdata.find({

        username:{
            $ne:req.user.username
        }

    });

    res.render("dashboard", {

        username:req.user.username,

        users

    });

}

module.exports = dashboard;