import { Router } from "express";
import { addorder,getMyOrders,getOrderById,cancelOrder,deleteOrder} from "../controller/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router =Router()

router.post("/addOrder",authMiddleware,addorder)
router.get("/getMyOrders",authMiddleware,getMyOrders)
router.get("/getOrderById/:id",authMiddleware,getOrderById)
router.patch("/cancelOrder/:id", authMiddleware,cancelOrder)
router.delete("/deleteOrder/:id", authMiddleware,deleteOrder)



export default router