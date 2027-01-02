import express from 'express';
import { deleteUserComment, editUserComment, getBlogComments, userComment } from './comments.controllers.js';
import { getUserMiddleware } from '../../middleware/user.middleware.js';
const router=express.Router();


router.post("/:id", getUserMiddleware, userComment);
router.get("/get-blog-comment/:id", getUserMiddleware,getBlogComments);
router.delete("/deleteComment/:commentID", getUserMiddleware,deleteUserComment);
router.post("/editComment/:editcommentID", getUserMiddleware,editUserComment);

export  {router as commentRoutes}