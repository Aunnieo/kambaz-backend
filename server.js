import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Quiz from "./models/Quiz.js";

dotenv.config();

const app = express();
app.use(cors());

app.get("/api/quizzes", async (req, res) => {
  const quizzes = await Quiz.find();
  res.json(quizzes);
});

app.post("/api/quizzes", async (req, res) => {
  const quiz = await Quiz.create(req.body);
  res.json(quiz);
});

app.delete("/api/quizzes/:id", async (req, res) => {
  await Quiz.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
