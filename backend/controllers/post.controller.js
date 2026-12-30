import User from "../model/user.model.js"
import cloudinary from "cloudinary"
import Post from "../model/post.model.js"
import Notification from "../model/notification.model.js"

export const createPost =async (req, res)=>{
    try{
        const { text } = req.body
        let { img } = req.body
        const userId = req.user._id.toString()
        const user = await User.findOne({_id:userId})

        if(!user){
            return res.status(400).json({error:"User Not found"})
        }

        if( !text && !img ){
            return res.status(400).json({error:" Post must have image or text"})
        }

        if(img){
            const uploadResponse = await cloudinary.uploader.upload(img)
            img = uploadResponse.secure_url
        }

        const newPost = new Post({
            user: userId,
            text,
            img
        })

        await newPost.save()
        await newPost.populate("user","-password")
        res.status(201).json(newPost)

    }catch(error){
        console.log("Error in createPost :" , error)
        res.status(500).json({error:"Internal server error"})
    }
} 

export const deletePost = async (req, res)=>{
    try{    
        const { id } = req.params
        const post = await Post.findById(id)
        if(!post){
            res.status(404).json({error:"Post Not found"})
        }
        if(post.user.toString() !== req.user._id.toString()){
            res.status(401).json({error:"Unauthorized you have no permission to delete"})
        }
        if(post.img){
            await cloudinary.uploader.destroy(post.img.split('/').pop().split('.')[0])
        }
        await Post.findByIdAndDelete(id)
        res.status(200).json({message:"Post Deleted"})
    }catch(error){
        console.log("Error in deletePost", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const commentPost = async (req, res)=>{
    try{    
        const { text } = req.body
        const postId = req.params.id
        const userId = req.user._id
        if(!text){
            res.status(404).json({error:"Text is Required"})
        }
        const post = await Post.findById(postId)
        if(!post){
            res.status(404).json({error:"Post Not found"})
        }
        const comment = {
            user: userId,
            text
        }
        post.comments.push(comment)
        await post.save()
        res.status(200).json(post)
    }catch(error){
        console.log("Error in commandPost", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const getlikePost = async (req, res)=>{
    try{  
        const userId = req.params.id
        const user = await User.findById(userId)
        if(!user){
            res.status(404).json({error:"User Not found"})
        }
        const likedPost = await Post.find({_id : {$in : user.likedPosts}})
        .populate({
            path:"user",
            select: "-password"
        })
        .populate({
            path:"comments.user",
            select: ["-password","-email","-bio","-link","-following","-follower"]
        })
        
        res.status(200).json(likedPost)
    }catch(error){
        console.log("Error in getlikedPosts", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const likeUnlikePost = async (req, res)=>{
    try{  
        const postId = req.params.id
        const userId = req.user._id
        const post = await Post.findById(postId)
        if(!post){
            res.status(404).json({error:"Post Not found"})
        }
        const userlikedPost = post.likes.includes(userId)
        if(userlikedPost){
            await Post.updateOne({_id:postId}, {$pull:{likes: userId}})
            await User.updateOne({_id:userId}, {$pull:{likedPosts: postId}})

            const updatedLikes = post.likes.filter((id)=> id.toString() !== userId.toString() )
            res.status(200).json(updatedLikes)
        }
        else{
            post.likes.push(userId) 
            await User.updateOne({_id:userId}, {$push:{likedPosts: postId}})
            await post.save()
            const notification = new Notification({
                from: userId,
                to: post.user,
                type:"Likes"
            })
            await notification.save()
            const updatedLikes = post.likes
            res.status(200).json(updatedLikes)
        }

    }catch(error){
        console.log("Error in likeUnlike", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const getAllPosts = async (req, res)=>{
    try{  
        const posts = await Post.find().sort({createdAt: -1}).populate({
            path:"user",
            select:"-password"
        })
        .populate({
            path:"comments.user",
            select: ["-password","-email","-bio","-link","-following","-follower"]
        })
        if(posts.length === 0){
            res.status(200).json([])
        }
        res.status(200).json(posts)
    }catch(error){
        console.log("Error in getAllPosts", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const getFollowingPost = async (req, res)=>{
    try{  
        const userId = req.user._id;
        const user = await User.findById(userId)
        if(!user){
            res.status(404).json({error:"User Not found"})
        }
        const following = user.following
        const feedPosts = await Post.find({user: {$in: following}}).sort({createdAt: -1})
        .populate({
            path:"user",
            select:"-password"
        })
        .populate({
            path:"comments.user",
            select: ["-password","-email","-bio","-link","-following","-follower"]
        })
        
        res.status(200).json(feedPosts)
    }catch(error){
        console.log("Error in getFollowingPost", error)
        res.status(500).json({error:"Internal server Error"})
    }
}

export const getUserPost = async (req, res)=>{
    try{  
        const { username } = req.params
        const user = await User.findOne({username})
        if(!user){
            res.status(404).json({error:"User Not found"})
        }
        const posts =  await Post.find({user: user._id}).sort({createdAt: -1})
        .populate({
            path:"user",
            select:"-password"
        })
        .populate({
            path:"comments.user",
            select: ["-password","-email","-bio","-link","-following","-follower"]
        })
        
        res.status(200).json(posts)
    }catch(error){
        console.log("Error in getUserPost", error)
        res.status(500).json({error:"Internal server Error"})
    }
}