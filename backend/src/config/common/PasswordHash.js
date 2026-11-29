import bcrypt from 'bcrypt';

const hashPassword=async(pass)=>{
const password=await bcrypt.hash(pass,10);
console.log("password is ",password);
return password;
}

export default hashPassword;