import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    senderAddress:{
        type:String,
        required:true
    },
    recipientAddress:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    timestamp:{
        type:Date,
        default:Date.now()
    }
});

export default mongoose.model('Transaction',transactionSchema)