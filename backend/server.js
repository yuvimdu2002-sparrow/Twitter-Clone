import  express from "express"
import dotenv from "dotenv"
import authRoute from "./routes/authRoute.js"
import useRoute from "./routes/useRoute.js"
import postRoute from "./routes/postRoute.js"
import notificationRoute from "./routes/notification.route.js"
import connectDb from "./db/connectDB.js"
import cookieParser from "cookie-parser"
import cloudinary from "cloudinary"
import cors from "cors"

dotenv.config()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    secret_key: process.env.CLOUDINARY_API_SECRET_KEY, 
})
const app = express()


const PORT = process.env.PORT || 8000

app.use(cors({
    origin : "http://localhost:5173",
    credentials: true
}))

// app.get("/", (req,res)=>{
//     res.send("Hello Makkaley...")
// })

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({
    extended: true
}))
app.use("/api/auth", authRoute)
app.use("/api/users", useRoute)
app.use("/api/posts", postRoute)
app.use("/api/notifications", notificationRoute)

app.listen(PORT,()=>{
    console.log(`Server is running on Port number ${PORT}`)
    connectDb()
})