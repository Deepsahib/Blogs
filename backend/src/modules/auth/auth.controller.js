import { validateRegisterUser } from "./auth.validation.js";
import { getRefreshTokenService, loginUserService, registerUserService } from "./auth.service.js";
import { verifyJwt } from "../../config/jwt/jwt.js";
import { User } from "../users/user.model.js";
import sendEmail from "../../config/email.service.js";
import { errorMessage, successMessage } from "../../config/responsehandlers/errorhandler.js";

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const isvalidate = validateRegisterUser(req.body);

    if (isvalidate) {
      const register = await registerUserService(req.body);

      return successMessage(res, 200, true, register, "Thanks for registering With Us");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message);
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

    if (loginUser) {
      return successMessage(res, 200, true, loginuser.user, loginuser.token, "You have been successfully LoggedIn");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message);
  }
};

export const refreshToken = async (req, res) => {
  try {
    const cookie = req.cookies;
    console.log("cookie is ", cookie);
    if (!cookie.refreshToken) {
      return res.status(200).json({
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
    if (isemailExist) {
      const code = 94141;
      console.log("isemailexist", isemailExist);
      isemailExist.forgotCode(code);
      await User.save();
      sendEmail(code);
      return successMessage(res, 200, true, isemailExist, "Verification email has been to this email");
    }
    if (!isemailExist) {
      return errorMessage(res, 400, false, "No email has been found", "Error");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "Error");
  }
};
