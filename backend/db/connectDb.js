import mongoose from "mongoose"

const connectDb = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb is connected")
    } catch(error){
        console.log("Error In DB connection",error)
        process.exit(1)
    }
}

export default connectDb