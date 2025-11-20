import { Schema, model } from "mongoose";


const JobSchema = new mongoose.Schema({
  title: String,
  company: String,
  category: String,
  location: String,
  description: String,
});
const Job= model("Job",jobSchema);