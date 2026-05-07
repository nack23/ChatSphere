let mongoose=require("mongoose")
require("dotenv").config();
let dbconnection=async(req,res)=>{
    try {
        let con=await mongoose.connect(process.env.MONGO_URL)
        console.log("DB connected")
    } catch (error) {
        console.log("db connection problem")
    }
}
module.exports=dbconnection