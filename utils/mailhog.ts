export async function getLatestOTP(): Promise<string> {
    const response = await fetch(
        "http://localhost:8025/api/v2/messages"
    );

    const data = await response.json();

    const emailBody = data.items[0].Content.Body;

    const otp = emailBody.match(/\b\d{6}\b/)?.[0];

    if (!otp) {
        throw new Error("OTP not found in email");
    }

    return otp;
}