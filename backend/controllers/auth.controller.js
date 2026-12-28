import User from "../model/user.model.js"
import bcrypt from "bcryptjs"
import generateToken from "../utils/generateToken.js"

export const signup = async (req, res) => {
    try {
        const { username, fullName, email, password } = req.body

        const emailRegex = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

        { username || fullName || email || password ||   res.status(400).json({ error: "All fields are required" })}

        if (!username) {
            return res.status(400).json({ error: "Username is required" })
        }
        if (!fullName) {
            return res.status(400).json({ error: "Full name is required" })
        }
        if (!email) {
            return res.status(400).json({ error: "Email is required" })
        }
        if (!password) {
            return res.status(400).json({ error:  "Password is required"  })
        }
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: "Invalid email Format" })
        }
        const existingEmail = await User.findOne({ email })
        const existingUsername = await User.findOne({ username })

        if (existingEmail || existingUsername) {
            return res.status(400).json({ error: "Already Existing User and Email" })
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "Password Must be minimum 6 characters" })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            username,
            fullName,
            email,
            password: hashedPassword
        })

        if (newUser) {
            generateToken(newUser._id, res)
            await newUser.save()
            res.status(201).json({
                message:"Account created succesfully"
            })
        }
        else {
            res.status(404).json({ error: "username, fullname and other fields required" })
        }

    }
    catch (error) {
        console.log("Error In SignUp", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        { username ||  password ||   res.status(400).json({ error: "All fields are required" })}

        if (!username) {
            return res.status(400).json({ error: "Username is required" })
        }
        if (!password) {
            return res.status(400).json({ error:  "Password is required"  })
        }
        const user = await User.findOne({ username })
        const isPasswordCorrect = await bcrypt.compare(password, user?.password || "")
        console.log(isPasswordCorrect)
        if (!user || !isPasswordCorrect) {
            return res.status(400).json({ error: "Invalid username or password" })
        }
        generateToken(user._id, res)
        res.status(200).json({
            message:"Login successfully"
        })
    } catch (error) {
        console.log("Error In Login", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const logout = async (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 })
        res.status(200).json({
            message: "Logout succesfull"
        })
    }
    catch (error) {
        console.log("Error In Logout", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const getMe = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.user._id }).select("-password")
        res.status(200).json(user)
    } catch (error) {
        console.log("Error In getrequest", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}