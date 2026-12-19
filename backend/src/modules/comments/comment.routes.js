import express from 'express';
import { getBlogComments, userComment } from './comments.controllers.js';
import { getUserMiddleware } from '../../middleware/user.middleware.js';
const router=express.Router();


router.post("/:id", getUserMiddleware, userComment);
router.get("/get-blog-comment/:id", getUserMiddleware,getBlogComments);

export  {router as commentRoutes}