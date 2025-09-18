import nodemailer from "nodemailer";
import  {emailTemplete}  from "./emailTemplete.js";
import  jwt  from "jsonwebtoken";

export default async function sendEmail(email){ 
  const transporter = nodemailer.createTransport({
   service: "Gmail",
    auth: {
     user: "mohamedmahmoude744@gmail.com",
     pass: "drnb fkqo wsuw umae",
  },
});
const emailToken = jwt.sign(email ,"myEmail")


  const info = await transporter.sendMail({
    from: '"ُChato App" <mohamedmahmoude744@gmail.com>',
    to: email,
    subject: "Verify your email address",
    text: "Please verify your email to complete your account setup.",
    html: emailTemplete(emailToken), 
  });

  console.log("Message sent:", info.messageId);

}