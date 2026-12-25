import Blog from "../blog/blog.model.js";
import Comment from "./comments.model.js";

export const userCommentService = async (text, blogId, userId) => {
  const isBlogExist=await Blog.findOne({_id:blogId});
  if(isBlogExist){
  const createComment = await Comment.create({
    userId,
    blogId,
    text,
  });
   return createComment;
}
 throw new Error("Error Finding Blog");
 
};

export const getUserCommentsServcice = async (blogId) => {
  const getBlogsComments = await Comment.find({ blogId }).populate("userId", "userName");
  return getBlogsComments;
};
