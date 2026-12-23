
import User from "../model/user.model.js"

export const getProfile = async (req, res) => {
    try {
        const {username} = req.params
        const user = await User.findOne({ username }).select("-password")
        if(!user){
            return  res.status(400).json({error:"User not found"})
         }

        res.status(200).json(user)
    } catch (error) {
        console.log("Error In get profile", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export const followUnfollowUser = async (req, res) => {
    try {
        const {id} = req.params
        const userToModify = await User.findById(id)
        const currentUser = await User.findById(req.user._id)

        if(id === req.user._id){
            return  res.status(400).json({error:"You can't follow/unfollow"})
         }
        
        if(!userToModify || !currentUser){
            return  res.status(400).json({error:"User not found"})
         }

        const isFollowing = currentUser.following.includes(id);

        if(isFollowing){
            await User.findByIdAndUpdate({_id:id}, {$pull:{followers: req.user._id}})
            await User.findByIdAndUpdate({_id:req.user.id}, {$pull:{following: id}})
            res.status(200).json({message:"Unfollow Succesfully"})
        }
        else{
            await User.findByIdAndUpdate({_id:id}, {$push:{followers: req.user._id}})
            await User.findByIdAndUpdate({_id:req.user.id}, {$push:{following: id}})
            res.status(200).json({message:"Follow Succesfully"})
        }

    } catch (error) {
        console.log("Error In get profile", error)
        res.status(500).json({ error: "Internal Server Error" })
    }
}
