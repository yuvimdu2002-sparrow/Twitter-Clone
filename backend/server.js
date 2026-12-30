import  express from "express"
import dotenv from "dotenv"
import authRoute from "./routes/authRoute.js"
import useRoute from "./routes/useRoute.js"
import postRoute from "./routes/postRoute.js"
import notificationRoute from "./routes/notification.route.js"
import connectDb from "./db/connectDb.js"
import cookieParser from "cookie-parser"
import { v2 as  cloudinary} from "cloudinary"
import cors from "cors"
import path from "path"

dotenv.config()
const __dirname = path.resolve()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET_KEY, 
})

// cloudinary.uploader
//   .upload("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")
//   .then((r) => console.log("UPLOAD OK", r.secure_url))
//   .catch((e) => console.log("UPLOAD FAILED", e));

cloudinary.api.ping().then(console.log).catch(console.error)

const app = express()


const PORT = process.env.PORT || 8000

app.use(cors({
    origin : "http://localhost:5173",
    credentials: true
}))

// app.get("/", (req,res)=>{
//     res.send("Hello Makkaley...")
// })

app.use(express.json({limit: "10mb"}))
app.use(cookieParser())
app.use(express.urlencoded({
    extended: true
}))
app.use("/api/auth", authRoute)
app.use("/api/users", useRoute)
app.use("/api/posts", postRoute)
app.use("/api/notifications", notificationRoute)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"/frontend/dist")))
    app.use((req,res)=>{
        res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"))
    })
}

app.listen(PORT,()=>{
    console.log(`Server is running on Port number ${PORT}`)
    connectDb()
})