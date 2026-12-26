import Comment from "../comments/comments.model.js";
import Blog from "./blog.model.js";

export const createBlogService = async ({ title, description, category, imagekitImageUrl, user }) => {
  const blogCreated = await Blog.create({
    title,
    description,
    imageUrl: imagekitImageUrl.url,
    userId: user,
    category,
  });

  return blogCreated;
};

export const getAllBlogsService = async (id, page, limit) => {
  const skip = (page - 1) * limit;
  const blogs = await Blog.find({ userId: { $ne: id } })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const returnData = blogs.map((a, b) => {
    return {
      ...a.toObject(),
      isLiked: a.likes.includes(id),
    };
  });
  const count = await Blog.countDocuments({ userId: { $ne: id } });
  return {
    data: returnData,
    count,
  };
};

export const getBlogsByIdService = async (id) => {
  const response = await Blog.findById(id);
  if (response) {
    return response;
  }
   return false;
};

export const updateBlogService = async ({ id, title, description, user }) => {
  const updateBlog = await Blog.findOneAndUpdate({ _id: id, userId: user }, { title, description }, { new: true });
  if (updateBlog) {
    return updateBlog;
  }
   return false;
};

export const getUserBlogsSercvice = async (id) => {
  try {
    const getUser = await Blog.find({ userId: id });

    return getUser;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteBlogService = async (id, user) => {
  const deleteBlog = await Blog.findOneAndDelete({ _id: id, userId: user });
  if(deleteBlog){
     const deleteBlogComments=await Comment.deleteMany({blogId:id});
     console.log("fixed this code",deleteBlogComments)
  }
  
   if(deleteBlog){
    return deleteBlog;
   }
   return false;
};

export const likeUserBlogService = async (id, user) => {
  const likeblog = await Blog.findByIdAndUpdate(id, { $addToSet: { likes: user } }, { new: true });
  return {
    data: likeblog,
    length: likeblog.likes.length,
  };
};

export const dislikeBlogService = async (id, user) => {
  const dislikeBlog = await Blog.findByIdAndUpdate(id, { $pull: { likes: user } }, { new: true });
  return {
    data: dislikeBlog,
    length: dislikeBlog.likes.length,
  };
};

export const commentBlogService = async (comment, id) => {
  const blogs = await Blog.findById(id);

  blogs.comments.push({ comment: comment });
  blogs.save();
  return blogs;
};

export const getBlogCommentService = async (id) => {
  const commentBlog = await Blog.findById(id);
  return commentBlog.comments;
};
