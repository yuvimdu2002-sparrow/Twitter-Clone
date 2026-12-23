import  express from "express"
import dotenv from "dotenv"
import authRoute from "./routes/authRoute.js"
import useRoute from "./routes/useRoute.js"
import connectDb from "./db/connectDB.js"
import cookieParser from "cookie-parser"

dotenv.config()

const app = express()


const PORT = process.env.PORT || 8000

// app.get("/", (req,res)=>{
//     res.send("Hello Makkaley...")
// })

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRoute)
app.use("/api/users", useRoute)


app.listen(PORT,()=>{
    console.log(`Server is running on Port number ${PORT}`)
    connectDb()
})