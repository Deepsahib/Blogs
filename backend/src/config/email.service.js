import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendEmail(code){
let ans=await resend.emails.send({
  from: "My Blog <onboarding@resend.dev>",
  to: "sahibdeeep9@gmail.com",
  subject: "Reset Password",
  html: ` <h1>Reset Your Password</h1>

    <p>Click below to reset your password:</p>

    <a href="http://localhost:5173/reset-password/${code}">
      Reset Password
    </a>

    <p>This link expires in 15 minutes.</p>
  `
});

} 

export default sendEmail


