import api from "../api/axios.js";

export const createBlogService = async (data) => {
  const response = await api.post("api/v1/blog/create", data);
  return response;
};

export const getAllBlogsService = async (page, limit) => {
  const repsonse = await api.get(`api/v1/blog/all?page=${page}&limit=${limit}`);
  return repsonse.data;
};

export const getBlogById = async (id) => {
  const response = await api.get(`api/v1/blog/${id}`);
  return response.data;
};

export const getUserBlogsService = async () => {
  const response = await api.get("api/v1/blog/user");

  return response.data;
};

export const EditBlogService = async (id, data) => {
  const response = await api.post(`api/v1/blog/edit/${id}`, data);
  return response;
};

export const deleteBlogService=async(id)=>{
  const response=await api.delete(`api/v1/blog/delete/${id}`);
  return response;
}

export const likeBlogService=async(blogId,status)=>{
 const response=await api.post(`api/v1/blog/like/${blogId}`,{status:status});
 return response;
}

export const commentBlogService=async(id,comment)=>{
  const response=await api.post(`api/v1/comment/${id}`,{comment:comment});
  return response.data;
}

export const getBlogCommentService=async(id,page,limit)=>{
  console.log(page,limit);
const response=await api.get(`api/v1/comment/get-blog-comment/${id}?page=${page}&limit=${limit}`);
return response.data
}

export const commentDeleteService=async(commentId)=>{
const response=await api.delete(`api/v1/comment/deleteComment/${commentId}`);
return response.data
}

export const editBlogCommentService=async(editBlogId,text)=>{
const response=await api.post(`api/v1/comment/editComment/${editBlogId}`,{text});
return response.data;
}