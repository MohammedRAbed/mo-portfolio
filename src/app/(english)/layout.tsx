import PortfolioLayout, { portfolioMetadata } from "../PortfolioLayout";

export const metadata = portfolioMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
    return <PortfolioLayout locale="en">{children}</PortfolioLayout>;
}
