import mongoose from "mongoose"

const connectDb = async ()=>{
    try{
        await mongoose.connect('mongodb+srv://yuvimdu2002_db_user:x4CrjziTKOdY5LUH@socialmedia.y8wlahs.mongodb.net/media')
        console.log("Mongodb is connected")
    } catch(error){
        console.log("Error In DB connection",error)
        process.exit(1)
    }
}
 
connectDb()


const postSchema = mongoose.Schema({
    user: {
        type:mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    text: {
        type: String
    },
    img: {
        type: String
    },
    likes: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    comments: [
        {
            text: {
                type: String,
                required: true
            },
            user: {
                type:mongoose.Schema.Types.ObjectId,
                required: true,
                ref: "User"
            }
        }
    ]
},{
    timestamps:true
})

const Post = mongoose.model("Post", postSchema)

const NotificationScheme = mongoose.Schema({
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ["follow", "Likes"]
    },
    read: {
        type: Boolean,
        default: true,
    },
},
    {
        timestamps: true
    })
const Notification = mongoose.model("Notification", NotificationScheme)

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


// (async()=>{
//     const users = await Post.find()
//     console.log(users)
//     await mongoose.disconnect();
// })().catch(console.error)

// const Notify = async()=>{
//     try{
//         const users = await Notification.find()
//     console.log(users)
//     await mongoose.disconnect();
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// Notify()



const user=async()=>{
    try{
        const users = await User.find()
    console.log(users)
    await mongoose.disconnect();
    }
    catch(error){
        console.log(error)
    }
}

user()
