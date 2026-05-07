const userdata = require(
   "../model/signup-schema"
);

let profile = async (req, res) => {

    try {

        let user = await userdata.findById(
            req.params.id
        );

        res.render("profile", {

            currentUser:req.user,

            user

        });

    } catch (error) {

        console.log(error);

    }

}

module.exports = profile;