import express from 'express';
import { blogroutes } from '../modules/blog/blog.routes.js';
import { authRoutes } from '../modules/auth/auth.routes.js';
import { userRoutes } from '../modules/users/user.route.js';
import { commentRoutes } from '../modules/comments/comment.routes.js';
const router=express.Router();



router.use("/blog",blogroutes)
router.use("/auth",authRoutes)
router.use("/user",userRoutes)
router.use("/comment",commentRoutes)


export {router as indexRoutes};