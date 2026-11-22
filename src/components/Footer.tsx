import Brand from "./Brand";
import { Github, Linkedin, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import type { Locale } from "@/lib/locale";

const icons = { Email: Mail, LinkedIn: Linkedin, WhatsApp: SiWhatsapp, GitHub: Github };
const channels = ["Email", "LinkedIn", "WhatsApp", "GitHub"] as const;

export default function Footer({ locale }: { locale: Locale }) {
    const { socials } = portfolioData.personalInfo;
    const text = portfolioCopy[locale];

    return (
        <footer className="footer">
            <div className="wrap footer-inner">
                <Brand locale={locale} />
                <div className="footer-copy">
                    <p>{text.footer.credit}</p>
                </div>
                <div className="socials">
                    {channels.map((channel) => {
                        const Icon = icons[channel];
                        return (
                            <a key={channel} href={socials[channel]} className="icon-button"
                                target={channel === "Email" ? undefined : "_blank"}
                                rel="noreferrer" aria-label={text.socials[channel]} title={text.socials[channel]}>
                                <Icon size={18} />
                            </a>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
}
