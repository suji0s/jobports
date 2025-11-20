import express from "express";
import jobRoutes from "./doctorRoutes/index.js";


const router = express.Router();

router.use("/jobs", jobRoutes);


export default router;