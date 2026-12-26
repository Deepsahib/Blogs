export const errorMessage=(res,status,message,error,text)=>{
    return res.status(status).json({
      success:message,
      error:error,
      message:text
    })
}
export const successMessage=(res,status,success,data,message)=>{
    return res.status(status).json({
      success,
      data,
      message
    })
}

export const notValidRequest=(res,status)=>{
 return res.status(status).json({
  success:false,
   message:"Not a valid request"
 })
}

export const NotFound=(res,status)=>{
 return res.status(status).json({
  success:false,
  message:"Error",
 })
}
