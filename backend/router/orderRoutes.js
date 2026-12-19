import { Router } from "express";
import { addorder } from "../controller/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router =Router()

router.post("/addOrder",authMiddleware,addorder)

export default router