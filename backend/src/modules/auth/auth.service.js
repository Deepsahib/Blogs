import hashPassword from "../../config/common/PasswordHash.js";
import { getAccessToken, getRefreshToken } from "../../config/jwt/jwt.js";
import { User } from "../users/user.model.js";
import bcrypt from "bcrypt";
import crypto from "node:crypto";

export const registerUserService = async (body) => {
  const { email, userName, password } = body;

  const registerUser = await User.findOne({ email });

  if (registerUser) {
    throw new Error("User has already been registered with us");
  }

  const hashpassword = await bcrypt.hash(password, 10);

  const userRegister = await User.create({
    userName,
    email,
    password: hashpassword,
  });

  return {
    userName: userRegister.userName,
    email: userRegister.email,
  };
};

export const loginUserService = async (body) => {
  const { email, password } = body;

  const isExistingUser = await User.findOne({ email });
  console.log("is existing",isExistingUser);

  if (!isExistingUser) {
    throw new Error("User has not been registered with us");
  }
  const isPasswordCorrect = await bcrypt.compare(password, isExistingUser.password);

  if (!isPasswordCorrect) {
    throw new Error("Password is not correct");
  }
  const token = await getAccessToken(isExistingUser._id);

  const refreshToken = await getRefreshToken(isExistingUser._id);

  return {
    user: {
      name: isExistingUser.userName,
      email: isExistingUser.email,
      id:isExistingUser._id
    },
    token: token,
    refreshToken,
  };
};

export const getRefreshTokenService = (cookie) => {
  if (cookie) {
    const token = getAccessToken(cookie);
    return token;
  }
};

export const verifyResetPasswordTokenService = async (token, userId) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const isVerifyToken = await User.findOne({ forgotCode: hashedToken });
  if (!isVerifyToken) {
    throw new Error("The token in invalid");
  }
  const isNotExpired = isVerifyToken.forgotCodeExpiry > new Date(Date.now());
  if (isNotExpired == false) {
    throw new Error("Token has been expired");
  }
  return true;
};

export const resetUserPasswordsService = async (password, confirmPassword, code) => {
  const hashedToken = crypto.createHash("sha256").update(code).digest("hex");

  const findToReset = await User.findOne({ forgotCode: hashedToken });
  if (!findToReset) {
    throw new Error("Token has been invalid or expired");
  }

  const isPasswordNotExpired = findToReset.forgotCodeExpiry > new Date(Date.now());

  if (!isPasswordNotExpired) {
    throw new Error("Password has been expired");
  }

  const hashedPassword = await hashPassword(password);

  if (findToReset && isPasswordNotExpired) {
    const ans = await User.findOneAndUpdate(
      { forgotCode: hashedToken },
      { password: hashedPassword, forgotCode: null, forgotCodeExpiry: null },
      { new: true },
    );
    if(ans){
      return true;
    }
   
    
  }
};
