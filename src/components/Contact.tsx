"use client";

import { Fragment, useState } from "react";
import { Linkedin, Mail, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { sendEmail } from "@/app/actions/sendEmail";
import type { ContactLabels } from "@/data/portfolioCopy";
import type { Locale } from "@/lib/locale";

const contactIcons = { Email: Mail, LinkedIn: Linkedin, WhatsApp: SiWhatsapp };
const contactChannels = ["Email", "LinkedIn", "WhatsApp"] as const;
type Channel = (typeof contactChannels)[number];

export default function Contact({ locale, text, links, channelNames }: {
    locale: Locale;
    text: ContactLabels;
    links: Record<Channel, string>;
    channelNames: Record<Channel, string>;
}) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"sent" | "invalid" | "unavailable" | "failed" | null>(null);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        setIsSubmitting(true);
        setStatus(null);

        try {
            const result = await sendEmail(formData, locale);
            if (result.success) {
                setStatus("sent");
                form.reset();
            } else {
                setStatus(result.reason);
            }
        } catch {
            setStatus("failed");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section id="contact" className="contact-section">
            <div className="wrap section contact-layout">
                <div data-reveal>
                    <h2>
                        {text.heading.map(({ text, accent }) => (
                            accent ? <em key={text}>{text}</em> : <Fragment key={text}>{text}</Fragment>
                        ))}
                    </h2>
                    <p>{text.description}</p>
                    <div className="socials">
                        {contactChannels.map((channel) => {
                            const Icon = contactIcons[channel];
                            return (
                                <a key={channel} href={links[channel]} className="icon-button"
                                    aria-label={channelNames[channel]} title={channelNames[channel]}
                                    target={channel === "Email" ? undefined : "_blank"} rel="noreferrer">
                                    <Icon size={20} />
                                </a>
                            );
                        })}
                    </div>
                </div>
                <form onSubmit={handleSubmit} data-reveal aria-busy={isSubmitting}>
                    <fieldset disabled={isSubmitting}>
                        <legend className="label">{text.legend}</legend>

                        <label htmlFor="name">{text.name}</label>
                        <input id="name" name="name" autoComplete="name" required placeholder={text.namePlaceholder} dir="auto" />

                        <label htmlFor="email">{text.email}</label>
                        <input id="email" name="email" type="email" autoComplete="email" required placeholder="john@example.com" dir="ltr" />

                        <label htmlFor="message">{text.message}</label>
                        <textarea id="message" name="message" required rows={4} placeholder={text.messagePlaceholder} dir="auto" />

                        {status && <p role={status === "sent" ? "status" : "alert"}>{text[status]}</p>}
                        <button type="submit" className="button primary">
                            {isSubmitting ? text.sending : text.send} <Send size={16} className="directional" />
                        </button>
                    </fieldset>
                </form>
            </div>
        </section>
    );
}
