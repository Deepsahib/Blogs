import { validateRegisterUser } from "./auth.validation.js";
import {
  getRefreshTokenService,
  loginUserService,
  registerUserService,
  resetUserPasswordsService,
  verifyResetPasswordTokenService,
} from "./auth.service.js";
import { verifyJwt } from "../../config/jwt/jwt.js";
import { User } from "../users/user.model.js";
import sendEmail from "../../config/email.service.js";
import { errorMessage, notValidRequest, successMessage } from "../../config/responsehandlers/errorhandler.js";
import { generateRandomCode } from "../../config/common/CodeGenerator.js";
import crypto from "node:crypto";

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const isvalidate = validateRegisterUser(req.body);

    if (isvalidate) {
      const register = await registerUserService(req.body);

      return successMessage(res, 200, true, register, "Thanks for registering With Us");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "There has been registering this user");
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const loginuser = await loginUserService({ email, password });

    if (loginuser) {
      res.cookie("refreshToken", `${loginuser.refreshToken}`, {
        maxAge: 15 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
    }

    const User = {
      user: loginuser.user,
      accessToken: loginuser.token,
    };

    if (loginuser) {
      return successMessage(res, 200, true, User, "You have been successfully LoggedIn");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message);
  }
};

export const refreshToken = async (req, res) => {
  try {
    const cookie = req.cookies;

    if (!cookie.refreshToken) {
      return res.status(400).json({
        status: false,
        message: "Refresh token has been expired",
      });
    }

    const verifycookie = await verifyJwt(cookie.refreshToken);

    const getrefreshToken = await getRefreshTokenService(verifycookie.userId);

    return successMessage(res, 200, true, getrefreshToken, "confirguring token", "hitted refresh token");
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "Erron in refresh token");
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const queryemail = email.toLowerCase();
    const isemailExist = await User.findOne({ email });
    if (!isemailExist) {
      return errorMessage(res, 400, false, "No email has been found", "Error");
    }
    const forgotCodeExpiry = new Date(Date.now() + 15 * 60 * 1000);

    if (isemailExist) {
      const code = generateRandomCode();
      
      const hashedToken = crypto.createHash("sha256").update(code).digest("hex");
    
      await User.findOneAndUpdate({ email: email }, { forgotCode: hashedToken, forgotCodeExpiry });
      await sendEmail(code);
      return successMessage(res, 200, true, isemailExist.email, "Verification email has been to this email");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "Error");
  }
};

export const verifyResetPasswordToken = async (req, res) => {
  try {
    const { token } = req.params;
    if (!token) {
      return notValidRequest(res, 404);
    }
    const response = await verifyResetPasswordTokenService(token);
    if (response) {
      return successMessage(res, 200, true, response, "Successfully verified");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "There has been while forgoting");
  }
};

export const resetUserPasswords = async (req, res) => {
  try {
    const { password, confirmPassword } = req.body;
    if (password != confirmPassword) {
      return res.status(400).json({
        status: false,
        message: "password and confirm-password should be same",
      });
    }
    const { code } = req.params;
    const response = await resetUserPasswordsService(password, confirmPassword, code);
    if (response = true) {
      return successMessage(res, 200, true, response, "Password Reset Successfully");
    }
  } catch (error) {
    return errorMessage(res, 400, true, error.message, "Not able to reset password");
  }
};

export const logOut = (req, res) => {
  try {
    res.clearCookie("refreshToken", { httpOnly: true });
    return successMessage(res, 200, true, "done", "Logggedout successfully");
  } catch (error) {
    return errorMessage(res, 401, false, error.message, "There has been error logging out");
  }
};
