let mongoose=require("mongoose")

let signup_schema = new mongoose.Schema({

    username:{

        type:String,
        required:true

    },

    email:{

        type:String,
        required:true,
        unique:true

    },

    password:{

        type:String,
        required:true

    }

}
);

let signup_data=mongoose.model("signup-data",signup_schema)
module.exports=signup_data