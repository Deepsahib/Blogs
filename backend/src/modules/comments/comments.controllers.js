import { errorMessage, NotFound, successMessage } from "../../config/responsehandlers/errorhandler.js";
import {
  deleteUserCommentService,
  editUserCommentService,
  getUserCommentsServcice,
  userCommentService,
} from "./comments.service.js";

export const userComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const blogId = req.params.id;
    const { user } = req;
    const comments = await userCommentService(comment, blogId, user);
    if (comments) {
      return successMessage(res, 200, true, comments, "Comment Added successfully");
    }
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "Error fetching comments");
  }
};

export const getBlogComments = async (req, res) => {
  try {
    const blogId = req.params.id;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const userBlogComments = await getUserCommentsServcice(blogId, page, limit);
    if (userBlogComments) {
      return successMessage(res, 200, true, userBlogComments, "Successfully fetched comments");
    }
  } catch (error) {
    return errorMessage(res, 401, false, error.message, "There has been error occured fetching comments");
  }
};

export const deleteUserComment = async (req, res) => {
  try {
    const { user } = req;
    console.log("came here ");
    const { commentID } = req.params;
    console.log("commentId", commentID);
    console.log("came here for testing");
    const deleteComment = await deleteUserCommentService(commentID, user);
    if (deleteComment) {
      return successMessage(res, 200, true, deleteComment, "Successfully deleted comment");
    }
    if (!deleteComment) {
      return NotFound(res, 404);
    }
  } catch (error) {
    return errorMessage(res, 404, false, error.message, "Error deleting your comment");
  }
};

export const editUserComment = async (req, res) => {
  try {
    const { editcommentID } = req.params;
    const { user } = req;
    const { text } = req.body;
    const editUserComment = await editUserCommentService(editcommentID, text);
    if (editUserComment) {
      return successMessage(res, 200, true, editUserComment, "Successfully Edited Comment");
    }
    return NotFound(res, 404);
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "Error updating Comment");
  }
};
