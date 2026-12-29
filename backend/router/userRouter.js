import express from "express";

import { registerUser } from "../controller/userControllers.js";
import {loginUser, getUser, logoutUser} from "../controller/userControllers.js";
import authMiddleware from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/register", registerUser);
router.post("/login",loginUser)
router.post("/logout",logoutUser)



// router.get("/profile", authMiddleware, (req, res) => {
//   res.json({
//     message: "Profile accessed successfully",
//     user: req.user
//   });
// });


router.get("/profile", authMiddleware, getUser);
router.get("/getUser", authMiddleware, getUser)
export default router;
