const mongoose = require("mongoose");

let chatSchema = new mongoose.Schema({

    username:String,

    message:String

},
{
    timestamps:true
});

const chatdb = mongoose.model(
    "groupmessages",
    chatSchema
);

module.exports = chatdb;