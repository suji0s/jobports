import express from "express";
import Job from "../../db/models/jobSchema.js";
const router = express.Router();


router.get("/" ,async (req, res) => {
  const { category } = req.query;
  const jobs = category? await Job.find({ category }) : await Job.find();
  res.json(jobs);
});


// Post job
router.post("/" ,async (req, res) => {
  const body= {...req.body};
  await Job.creat(body);
  res.json({ message: "Job Created Successfully" });
});

export default router;