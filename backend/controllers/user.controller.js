
import User from "../model/user.model.js"
import Notification from "../model/notification.model.js"
import bcrypt from "bcryptjs"
import cloudinary from "cloudinary"

export const getProfile = async (req, res) => {
    try {
        const { username } = req.params
        const user = await User.findOne({ username }).select("-password")
        if (!user) {
            return res.status(404).json({ error: "User not found" })
        }

        res.status(200).json(user)
    } catch (error) {
        console.log("Error In get profile", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const followUnfollowUser = async (req, res) => {
    try {
        const { id } = req.params
        const userToModify = await User.findById(id)
        const currentUser = await User.findById(req.user._id)

        console.log(id, req.user._id)

        if (id === req.user._id.toString()) {
            return res.status(400).json({ error: "You can't follow/unfollow" })
        }

        if (!userToModify || !currentUser) {
            return res.status(404).json({ error: "User not found" })
        }

        const isFollowing = currentUser.following.includes(id);

        if (isFollowing) {
            await User.findByIdAndUpdate({ _id: id }, { $pull: { followers: req.user._id } })
            await User.findByIdAndUpdate({ _id: req.user.id }, { $pull: { following: id } })
            res.status(200).json({ message: "Unfollow Succesfully" })
        }
        else {
            await User.findByIdAndUpdate({ _id: id }, { $push: { followers: req.user._id } })
            await User.findByIdAndUpdate({ _id: req.user.id }, { $push: { following: id } })

            const newNotification = new Notification({
                type: "follow",
                from: req.user._id,
                to: userToModify._id
            })
            await newNotification.save()
            res.status(200).json({ message: "Follow Succesfully" })
        }
    } catch (error) {
        console.log("Error In followUnfollowUser", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const getSuggestedUser = async (req, res) => {
    try {
        const userId = req.user._id
        const userFollowedByMe = await User.findById({ _id: userId }).select("-passsword")

        const users = await User.aggregate([
            {
                $match: {
                    _id: { $ne: userId }
                },
            }, {
                $sample: {
                    size: 10
                }
            }
        ])
        const filteredUser = users.filter((user) => !userFollowedByMe.following.includes(user._id))
        const suggestedUsers = filteredUser.slice(0, 4)

        suggestedUsers.forEach((user) => (user.password = null))



        res.status(200).json(suggestedUsers)
    } catch (error) {
        console.log("Error In getSuggestedUser", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const updateUser = async (req, res) => {
    try {
        const userId = req.user._id

        const { username, fullName, email, currentPassword, newPassword, bio, link } = req.body
        let { profileImg, coverImg } = req.body

        let user = await User.findById({ _id: userId })
        if (!user) {
            return res.status(404).json({ error: "User not found" })
        }

        if ((!newPassword && currentPassword) || (newPassword && !currentPassword)) {
            return res.status(400).json({ error: "Please enter both password" })
        }

        if (currentPassword && newPassword) {
            const isMatch = await bcrypt.compare(currentPassword, user.password)
            console.log(isMatch)
            if (!isMatch) {
                return res.status(400).json({ error: "Current password is mismatch" })
            }
            if (newPassword.length < 6) {
                return res.status(400).json({ error: "Minimum password length 6 required" })
            }
            const salt = await bcrypt.genSalt(10)
            user.password = await bcrypt.hash(newPassword, salt)
        }

        // if (profileImg) {
        //     if(user.profileImg){
        //         await cloudinary.uploader.destroy(user.profileImg.split('/').pop().split('.')[0])
        //     }
        //     const uploadResponse = await cloudinary.uploader.upload(profileImg)
        //     profileImg = uploadResponse.secure_url
        // }
        // if (coverImg) {
        //     if(user.coverImg){
        //         await cloudinary.uploader.destroy(user.coverImg.split('/').pop().split('.')[0])
        //     }
        //     const uploadResponse = await cloudinary.uploader.upload(coverImg)
        //     coverImg = uploadResponse.secure_url
        // }

        user.username = username || user.username
        user.fullName = fullName || user.fullName
        user.email = email || user.email
        user.bio =  user.bio || user.bio
        user.link = link || user.link
        user.profileImg = profileImg || user.profileImg
        user.coverImg = coverImg || user.coverImg

        await user.save()

        user = await User.findById({ _id: userId }).select("-password")

        res.status(200).json(user)
    } catch (error) {
        console.log("Error In updateUser", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}