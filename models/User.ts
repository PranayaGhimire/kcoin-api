import mongoose from "mongoose";
import { v4 as uuidv4} from "uuid"

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    walletAddress:{
        type:String,
        default:uuidv4
    }
});

export default mongoose.model("User",userSchema);