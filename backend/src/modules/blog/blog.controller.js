import { uploadToImagekit } from "../../config/ImageKit/imagekitImageuploader.js";
import { errorMessage, NotFound, successMessage } from "../../config/responsehandlers/errorhandler.js";
import Blog from "./blog.model.js";
import {
  commentBlogService,
  createBlogService,
  deleteBlogService,
  dislikeBlogService,
  getAllBlogsService,
  getBlogCommentService,
  getBlogsByIdService,
  getUserBlogsSercvice,
  likeUserBlogService,
  updateBlogService,
} from "./blog.service.js";

export const createBlog = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const { user } = req;
    const file = req.file;

    const imagekitImageUrl = await uploadToImagekit(file);
     console.log("came here")
    const create = await createBlogService({
      title,
      description,
      category,
      imagekitImageUrl,
      user,
    });

    return successMessage(res, 200, true, create, "Your Blog Has Been Created Successfully");
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "There has been error fetching blogs");
  }
};

export const getAllBlogs = async (req, res) => {
  try {
    const { user } = req;
    const { page, limit } = req.query;

    const allBlogs = await getAllBlogsService(user, page, limit);

    if (!allBlogs) {
      return res.status(400).json({
        success: false,
        message: "No blog has been found",
      });
    }
    return successMessage(res, 200, true, allBlogs, "All blogs has been fetched successfully");
  } catch (error) {
    return errorMessage(res, 400, false, error.message, "There has been error fetching blogs");
  }
};

export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blogById = await getBlogsByIdService(id);
    if (blogById) {
      return successMessage(res, 200, true, blogById, "Your blog has been fetched");
    }
    if(!blogById){
      return NotFound(res,400)
    }
  } catch (error) {
    return errorMessage(res, 404, false, error.message, "Error fetching your blogs");
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const {user}=req;
    const { title, description } = req.body;
    const updatedBlog = await updateBlogService({ id, title, description,user });
    if(!updatedBlog){
      return NotFound(res,404);
    }
    return successMessage(res, 200, true, updatedBlog, "Your blog has been updated");
  } catch (error) {
    return errorMessage(res,400,false,error.message, "There is an error updating your blog");
  }
};

export const getUserBlogs = async (req, res) => {
  try {
    const { user } = req;

    const userBlogs = await getUserBlogsSercvice(user);

    return successMessage(res, 200, "true", userBlogs, "Fetched successfully");
  } catch (error) {
    return errorMessage("false", error.message, "we are not able to get user blogs");
  }
};

export const deleteUserBlogs = async (req, res) => {
  try {
    const { id } = req.params;
    const {user}=req;
    const deleteBlogs = await deleteBlogService(id,user);
    if(!deleteBlogs){
      return NotFound(res,404);
    }
    return successMessage(res, 200, true, deleteBlogs, "Your blog has been deleted successfully");
  } catch (error) {
    return errorMessage(res,404,false, error.message, "Error happened while deleting");
  }
};

export const likeUserBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { user } = req;
    const checkBlogLikesstatus = await Blog.findById(id);
    let result;
    if (checkBlogLikesstatus.likes.includes(user)) {
      result = await dislikeBlogService(id, user);
    } else {
      result = await likeUserBlogService(id, user);
    }
    return successMessage(res, 200, true, result, "Blog likes has been updated successfully");
  } catch (error) {
    return errorMessage(res, 400, error.message, "There has been error liking this blog");
  }
};

export const commentBlog=async(req,res)=>{
 try {
   const {comment}=req.body;
 
   const {id}=req.params;
   
  const blogComment=await commentBlogService(comment,id);
  
  return successMessage(res,200,true,blogComment,"Your comment has been posted")

 } catch (error) {
  return errorMessage(res,400,false,error.message,"Error commenting this blog")
 }
}

export const getBlogComment=async(req,res)=>{
   try {
     const {id}=req.params;

  const blogComment=await getBlogCommentService(id);
  return successMessage(res,200,true,blogComment,"Success fetching Blog Comments")
   } catch (error) {
    return errorMessage(res,400,true,error.message,"Error fetching blog comment")
   }
}