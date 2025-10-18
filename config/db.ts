import mongoose from "mongoose"
export const mongoConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string)
        console.log("MongoDB Atlas Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}