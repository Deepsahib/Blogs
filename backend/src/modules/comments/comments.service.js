import Blog from "../blog/blog.model.js";
import Comment from "./comments.model.js";

export const userCommentService = async (text, blogId, userId) => {
  const isBlogExist = await Blog.findOne({ _id: blogId });
  if (isBlogExist) {
    const createComment = await Comment.create({
      userId,
      blogId,
      text,
    });
    return createComment;
  }
  throw new Error("Error Finding Blog");
};

export const getUserCommentsServcice = async (blogId, page, limit) => {
  const skip = (page - 1) * limit;

  const getBlogsComments = await Comment.find({ blogId })
    .populate("userId", "userName")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalDocuments = await Comment.countDocuments({ blogId });
  const totalPages = Math.ceil(totalDocuments / limit);
  const hasNextPage = page < totalPages;

  return {
    comments: getBlogsComments,
    totalDocuments,
    totalPages,
    hasNextPage,
    currentPage: page,
  };
};

export const deleteUserCommentService = async (commentId, userId) => {
  console.log("came here");
  const deletedComment = await Comment.findOneAndDelete({ _id: commentId, userId });
  console.log("deletecoment", deletedComment);
  if (deletedComment) {
    return true;
  }
  return false;
};

export const editUserCommentService = async (commentId, comment, blogId) => {
  const isCommentExist = await Comment.findOneAndUpdate({ _id: commentId }, { text: comment }, { new: true });
  if (isCommentExist) {
    return true;
  }
  if (!isCommentExist) {
    return false;
  }
};
