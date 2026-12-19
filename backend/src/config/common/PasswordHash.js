import bcrypt from 'bcrypt';

const hashPassword=async(pass)=>{
const password=await bcrypt.hash(pass,10);
return password;
}

export default hashPassword;