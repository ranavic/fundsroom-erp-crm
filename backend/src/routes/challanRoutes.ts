import { Router } from "express";
import { createChallan, getChallans, getChallanById, updateChallanStatus } from "../controllers/challanController";


import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authenticate, createChallan);
router.get("/", authenticate, getChallans);
router.get("/:id", authenticate, getChallanById);
router.put("/:id/status", authenticate, updateChallanStatus);

export default router;
