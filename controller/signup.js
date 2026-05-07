let path=require("path")

let signup=(req,res)=>{
     res.sendFile(
          path.join(__dirname, "../public/signup.html")
        );

}

module.exports=signup