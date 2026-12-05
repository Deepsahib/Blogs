import express from "express";
import { getMe, getMyProfile } from "./user.controller.js";
import { getUserMiddleware } from "../../middleware/user.middleware.js";

const router = express.Router();

router.get("/getProfile", getUserMiddleware, getMyProfile);
router.get("/getMe", getUserMiddleware, getMe);

export { router as userRoutes };
