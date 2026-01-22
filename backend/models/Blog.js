import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: [{ type: String, required: true }],
  description: { type: String, required: true },
  coverImage: { type: String },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

export default mongoose.model("Blog", blogSchema);
