const express=require("express");
const mypath=express.Router();

let homepage=require("../controller/homepage")
let signup=require("../controller/signup")
let login=require("../controller/login")
let signup_data=require("../controller/signupdata")
let logindata =require("../controller/login-data")
let dashboard=require("../controller/dasgboard")
let auth=require("../middleware/auth")
let groupchat=require("../controller/groupchat")
const profile = require(
   "../controller/profile"
);
const logout = require(
   "../controller/logout"
);

mypath.get("/", homepage)
mypath.get("/signup", signup)
mypath.get("/login", login)
mypath.route("/signup-data").post(signup_data);
mypath.post("/login-data", logindata)
mypath.get("/dashboard",auth,dashboard)
mypath.get("/group-chat",auth,groupchat)
mypath.get(
   "/profile/:id",
   auth,
   profile
);
mypath.get(
   "/logout",
   logout
);

module.exports=mypath