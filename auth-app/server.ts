import express from "express";
import { generateOTP } from "../utils/otp";
import { sendOTP } from "../utils/email";
import path from 'path';

const app = express();
app.use(express.static(path.join(process.cwd(), 'public')));
app.use(express.json());

let storedOTP = "";

app.post("/login", async (req, res) => {

    const { username, password } = req.body;

    if (username !== "student" || password !== "Password123") {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    storedOTP = generateOTP();

    await sendOTP("student@example.com", storedOTP);

    res.json({
        message: "OTP sent successfully"
    });
});

app.post("/verify-otp", (req, res) => {

    const { otp } = req.body;

    if (otp !== storedOTP || !storedOTP) {
        return res.status(401).json({
            message: "Invalid OTP"
        });
    }

    storedOTP = "";

    res.json({
        message: "Authentication successful"
    });
});

app.listen(4000, () => {
    console.log("Authentication server running on port 4000");
});