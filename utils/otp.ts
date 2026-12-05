import { sendOTP } from "./email";

export function generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

async function testOTPEmail() {
    const otp = generateOTP();

    console.log("Generated OTP:", otp);

    await sendOTP("manoj@gmail.com", otp);

    console.log("OTP email sent successfully!");
}

testOTPEmail();