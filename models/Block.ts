import mongoose from "mongoose";

const blockSchema = new mongoose.Schema({
    index:Number,
    timeStamp:{
        type:Date,
        Default:Date.now()
    },
    transactions:[mongoose.Schema.Types.ObjectId],
    previousHash:String,
    hash:String,
    nonce:Number
});

export default mongoose.model("Block",blockSchema)