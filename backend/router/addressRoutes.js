
import { Router } from "express";
import addAddress from "../controller/addressControllers.js"
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();
router.post("/addAddress",authMiddleware ,addAddress);


export default router
