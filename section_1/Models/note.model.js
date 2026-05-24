
const mongoose=require("mongoose");

const noteSchema=new mongoose.Schema({
    name:String,
    Age:Number,
})


const notemodel=mongoose.model("note",noteSchema);

module.exports=notemodel;