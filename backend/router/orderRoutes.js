import { Router } from "express";
import { addorder,getMyOrders } from "../controller/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router =Router()

router.post("/addOrder",authMiddleware,addorder)
router.get("/getMyOrders",authMiddleware,getMyOrders)

export default router