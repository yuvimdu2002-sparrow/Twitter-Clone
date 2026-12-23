import mongoose from "mongoose"

const connectDb = async ()=>{
    try{
        await mongoose.connect('mongodb+srv://yuvimdu2002_db_user:x4CrjziTKOdY5LUH@socialmedia.y8wlahs.mongodb.net/')
        console.log("Mongodb is connected")
    } catch(error){
        console.log("Error In DB connection",error)
        process.exit(1)
    }
}
 

connectDb()


const USerSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required: true, 
            unique: true
        },
        fullName: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true, 
            unique: true
        },
        password: {
            type: String,
            required: true, 
            minLength: 6
        },
        followers: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: []
        }],
        following: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: []
        }],
        profileImg: {
            type: String,
            default: ''
        },
        covserImg: {
            type: String,
            default: ''
        },
        bio: {
            type: String,
            default: ''
        },
        link: {
            type: String,
            default: ''
        },
    },
    {
        timestamps:true
    }
)

const User = mongoose.model("User", USerSchema);


(async()=>{
    const users = await User.find()
    console.log(users)
    await mongoose.disconnect();
})().catch(console.error)