import express from "express";
import {
  commentBlog,
  createBlog,
  deleteUserBlogs,
  getAllBlogs,
  getBlogById,
  getBlogComment,
  getUserBlogs,
  likeUserBlog,
  updateBlog,
} from "./blog.controller.js";
import upload from "../../config/multer.js";
import { getUserMiddleware } from "../../middleware/user.middleware.js";
const router = express();

router.post("/create", upload.single("imageUrl"), getUserMiddleware, createBlog);
router.get("/all", getUserMiddleware, getAllBlogs);
router.get("/user", getUserMiddleware, getUserBlogs);
router.post("/edit/:id", getUserMiddleware, updateBlog);
router.get("/:id", getBlogById);
router.delete("/delete/:id", getUserMiddleware, deleteUserBlogs);
router.post("/like/:id", getUserMiddleware, likeUserBlog);
router.post("/comment/:id", getUserMiddleware, commentBlog);
router.get("/comments/:id", getUserMiddleware, getBlogComment);

export { router as blogroutes };
