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

export const getUserCommentsServcice = async (blogId,page,limit) => {
    const skip = (page - 1) * limit;

  const getBlogsComments = await Comment.find({ blogId }).populate("userId", "userName").skip(skip).limit(limit).sort({createdAt:-1});
  return getBlogsComments;
};
