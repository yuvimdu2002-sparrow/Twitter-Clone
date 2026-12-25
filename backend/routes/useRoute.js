import express from "express";
import { getProfile, followUnfollowUser, getSuggestedUser, updateUser} from "../controllers/user.controller.js"
import protectRoute from "../middleware/protectRoute.js"

const router = express.Router()

router.get("/profile/:username", protectRoute, getProfile)
router.post("/follow/:id", protectRoute, followUnfollowUser)
router.get("/suggested", protectRoute, getSuggestedUser)
router.post("/update", protectRoute, updateUser)

export default router;