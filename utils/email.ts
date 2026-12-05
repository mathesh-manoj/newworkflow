
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "localhost",
    port: 1025,
    secure: false
});

export async function sendOTP(email: string, otp: string) {
    await transporter.sendMail({
        from: "mathesh@gmail.com",
        to: email,
        subject: "Your Login OTP",
        text: `Your verification OTP is ${otp}`
    });
}
