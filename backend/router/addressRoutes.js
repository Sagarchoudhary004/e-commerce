
import { Router } from "express";
import { addAddress, getAddresses, updateAddress,deleteAddress} from "../controller/addressControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();
router.post("/addAddress",authMiddleware ,addAddress);
router.get("/getAddresses", authMiddleware ,getAddresses);
router.put("/updateAddress/:id", authMiddleware,updateAddress);
router.delete("/deleteAddress/:id" , authMiddleware, deleteAddress);


export default router
