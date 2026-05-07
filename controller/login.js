let path=require("path")

let login=(req,res)=>{
     res.sendFile(
          path.join(__dirname, "../public/login.html")
        );

}
module.exports=login