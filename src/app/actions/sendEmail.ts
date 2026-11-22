"use server";

import nodemailer from "nodemailer";
import { formatPortfolioEmail } from "@/lib/portfolioEmail";
import type { Locale } from "@/lib/locale";

type SendResult = { success: true } | { success: false; reason: "invalid" | "unavailable" | "failed" };

function readField(formData: FormData, key: string) {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
}

export async function sendEmail(formData: FormData, locale: Locale): Promise<SendResult> {
    const name = readField(formData, "name");
    const email = readField(formData, "email");
    const message = readField(formData, "message");

    if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
        return { success: false, reason: "invalid" };
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    if (!user || !pass) {
        console.error("Missing email credentials in environment variables.");
        return { success: false, reason: "unavailable" };
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user, pass },
    });

    try {
        const letter = formatPortfolioEmail({ name, email, message, locale: locale === "ar" ? "ar" : "en" });
        await transporter.sendMail({ from: user, to: user, ...letter });
        return { success: true };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, reason: "failed" };
    }
}
