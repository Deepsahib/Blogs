import Blog from "../blog/blog.model.js";
import Comment from "./comments.model.js";

export const userCommentService = async (text, blogId, userId) => {
  const createComment = await Comment.create({
    userId,
    blogId,
    text,
  });
  console.log("create comment", createComment);
};

export const getUserCommentsServcice = async (blogId) => {
  const getBlogsComments = await Comment.find({ blogId }).populate("userId", "userName");
  return getBlogsComments;
};
