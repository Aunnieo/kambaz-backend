import mongoose from "mongoose";

const QuizSchema = new mongoose.Schema(
  {
    title: String,
    course: String,
    published: Boolean,
    quizType: String,
    description: String,
    points: Number,
    questions: Number,
    availableFrom: String,
    availableUntil: String,
    dueDate: String,
  },
  { timestamps: true }
);

export default mongoose.model("Quiz", QuizSchema);
