import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userName: {
    type:String,
    required:true
  },

  email: {
    type:String,
    required:true
  },

  password: {
   type:String,
   required:true
  },

  forgotCode:{
    type:String,
  },
  forgotCodeExpiry: {
    type: Date,
    default: null
}
});

export const User=new mongoose.model("User",userSchema)
