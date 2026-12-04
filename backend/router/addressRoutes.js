
import { Router } from "express";
import { addAddress, getAddresses } from "../controller/addressControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();
router.post("/addAddress",authMiddleware ,addAddress);
router.get("/getAddresses", authMiddleware ,getAddresses)


export default router
