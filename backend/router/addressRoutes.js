
import { Router } from "express";
import { addAddress, getAddresses, updateAddress } from "../controller/addressControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();
router.post("/addAddress",authMiddleware ,addAddress);
router.get("/getAddresses", authMiddleware ,getAddresses);
router.put("/updateAddress/:id", authMiddleware,updateAddress);


export default router
