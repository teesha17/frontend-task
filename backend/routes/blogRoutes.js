import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  createBlog,
  getBlogs,
  getBlogById,
  getMyBlogs,
  updateBlog,
  deleteBlog
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getBlogs);
router.get("/my", authMiddleware, getMyBlogs);
router.get("/:id", getBlogById);
router.post("/", authMiddleware, createBlog);
router.put("/:id", authMiddleware, updateBlog);
router.delete("/:id", authMiddleware, deleteBlog);

export default router;
