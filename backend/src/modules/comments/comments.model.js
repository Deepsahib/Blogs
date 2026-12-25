import mongoose from "mongoose";

const commentModel=new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    blogId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blogs"
    },
    text:{
        type:String
    }
}) 

const Comment=new mongoose.model("Comment",commentModel);
export default Comment;