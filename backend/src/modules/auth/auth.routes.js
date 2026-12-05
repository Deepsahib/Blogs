import express from 'express';
import { forgotPassword, loginUser, logOut, refreshToken, registerUser, resetUserPasswords, verifyResetPasswordToken } from './auth.controller.js';
const router=express.Router();


router.post("/register",registerUser)
router.post("/login",loginUser)
router.post("/refresh-token",refreshToken)
router.post("/forgot-password",forgotPassword)
router.post("/reset-password/:token",verifyResetPasswordToken)
router.post("/resetPasswords/:code",resetUserPasswords)
router.post("/logout",logOut)

export {router as authRoutes}