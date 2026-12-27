import mongoose from "mongoose";
import { User } from "./user.model.js";

export const getMyProfileService = (id) => {
  const userProfile = User.findById(id).select("-password -forgotCode");
  return userProfile;
};

export const getMeService = async (id) => {
  const response = await User.findOne({ _id: id });

  if (response) {
    return {
      id: response._id,
      userName: response.userName,
      email: response.email,
    };
  }
  return false;
};
