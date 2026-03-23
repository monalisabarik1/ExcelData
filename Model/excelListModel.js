const mongoose = require("mongoose");

const excel = new mongoose.Schema(
    {
        name:{type:String,required:true},
        email:{type:String,required:true},
        phone:{type:String,required:true},
        subject:{type:String,required:true},
        resume:{type:String,required:true}
    },{
        timeStamps:true,
    }
)
module.exports = new mongoose.model("Excel",excel);