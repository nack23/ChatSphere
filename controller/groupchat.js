const chatdb = require("../model/chat-schema");

let groupchat = async (req, res) => {

    let allmessages = await chatdb.find();

    res.render("groupchat", {

        username:req.user.username,

        useremail:req.user.email,

        messages:allmessages

    });

}

module.exports = groupchat;