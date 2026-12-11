import { errorMessage, successMessage } from "../../config/responsehandlers/errorhandler.js";
import { getMeService, getMyProfileService } from "./user.service.js";

export const getMyProfile = async (req, res) => {
  try {
    const { user } = req;
    console.log("user is ",user)

    const profile = await getMyProfileService(user);
    return successMessage(res, 200, true, profile, "Your profile has been fetched");
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "There has been error get profile");
  }
};

export const getMe = async (req, res) => {
  const { user } = req;

  const isUserLoggedIn = await getMeService(user);
  if (isUserLoggedIn) {
    return successMessage(res, 200, true, isUserLoggedIn, "User has been loggedIn");
  }
  return errorMessage(res, 401, true, "error message", "Not loggedIn");
};
