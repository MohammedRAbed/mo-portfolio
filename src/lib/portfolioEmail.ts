import type { Locale } from "@/lib/locale";

const labels = {
    en: {
        letterhead: "Mohammed Abed · Portfolio",
        title: "New portfolio message",
        name: "From",
        address: "Reply address",
        message: "Message",
    },
    ar: {
        letterhead: "محمد عابد · معرض الأعمال",
        title: "رسالة جديدة من معرض الأعمال",
        name: "المُرسِل",
        address: "عنوان الردّ",
        message: "الرسالة",
    },
};

const htmlEntities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

export function formatPortfolioEmail({ name, email, message, locale }: {
    name: string;
    email: string;
    message: string;
    locale: Locale;
}) {
    const copy = labels[locale];
    const direction = locale === "ar" ? "rtl" : "ltr";
    const align = locale === "ar" ? "right" : "left";
    const labelFont = locale === "ar" ? "Tahoma, Arial, sans-serif" : "Courier New, monospace";
    const bodyFont = "Georgia, 'Times New Roman', serif";
    const labelStyle = `color:#7d303e;font:700 13px/1.45 ${labelFont};`;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const replyUrl = "mailto:" + encodeURIComponent(email).replace("%40", "@");
    const safeMessage = message.split(/\r\n|\r|\n/g)
        .map((line) => `<div dir="auto">${escapeHtml(line) || "&nbsp;"}</div>`)
        .join("");
    const fromName = name.replace(/[\r\n]+/g, " ");

    return {
        subject: locale === "ar" ? `${copy.title} من ${fromName}` : `${copy.title} from ${fromName}`,
        replyTo: { name: fromName, address: email },
        text: `${copy.title}\n\n${copy.name}: ${name}\n${copy.address}: ${email}\n\n${copy.message}\n${message}`,
        html: `<!doctype html>
<html lang="${locale}" dir="${direction}">
  <body style="margin:0;padding:0;background-color:#ebe3d0;color:#302c25;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ebe3d0">
      <tr><td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#f6f0e3"
          dir="${direction}" style="max-width:620px;background-color:#f6f0e3;color:#302c25;border:1px solid #c4bbaa;text-align:${align};">
          <tr><td bgcolor="#432c32" style="padding:16px 24px;background-color:#432c32;color:#fbf0d9;font:700 14px/1.5 ${labelFont};">
            ${copy.letterhead}
          </td></tr>
          <tr><td style="padding:22px 24px 0;">
            <h1 style="margin:0;padding-bottom:14px;border-bottom:3px double #82796a;font:400 30px/1.2 ${bodyFont};color:#302c25;">${copy.title}</h1>
          </td></tr>
          <tr><td style="padding:18px 24px 0;font:16px/1.5 ${bodyFont};overflow-wrap:anywhere;">
            <p style="margin:0 0 4px;${labelStyle}">${copy.name}</p>
            <p dir="auto" style="margin:0 0 14px;">${safeName}</p>
            <p style="margin:0 0 4px;${labelStyle}">${copy.address}</p>
            <p style="margin:0;"><a dir="ltr" href="${replyUrl}" style="color:#7d303e;text-decoration:underline;">${safeEmail}</a></p>
          </td></tr>
          <tr><td style="padding:22px 24px 28px;">
            <p style="margin:0;padding-top:16px;border-top:1px solid #c4bbaa;${labelStyle}">${copy.message}</p>
            <div style="margin:8px 0 0;color:#302c25;font:16px/1.65 ${bodyFont};overflow-wrap:anywhere;">${safeMessage}</div>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`,
    };
}
