import { test, expect } from "@playwright/test";
import { getLatestOTP } from "../utils/mailhog";

test("Retrieve OTP from MailHog", async () => {

    const otp = await getLatestOTP();

    console.log("Retrieved OTP:", otp);

    expect(otp).toMatch(/^\d{6}$/);

});