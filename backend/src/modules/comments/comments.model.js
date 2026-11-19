import mongoose from "mongoose";

const commentModel=await mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    blogId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blog"
    },
    text:{
        type:String
    }
}) 

const Comment=await mongoose.Model("Comment",commentModel);
export default Comment;