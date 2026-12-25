import express from "express"
import protectRoute from "../middleware/protectRoute.js"
import { createPost, deletePost, commentPost, likeUnlikePost, getAllPosts, getlikePost, 
    getFollowingPost, getUserPost } from "../controllers/post.controller.js"

const router = express.Router()

router.post("/create", protectRoute, createPost)
router.get("/likes/:id", protectRoute, getlikePost)
router.post("/like/:id", protectRoute, likeUnlikePost)
router.get("/user/:username", protectRoute, getUserPost)
router.post("/comment/:id", protectRoute, commentPost)
router.delete("/:id", protectRoute, deletePost)
router.get("/all",protectRoute, getAllPosts)
router.get("/following",protectRoute, getFollowingPost)

export default router