import PortfolioLayout, { portfolioMetadata } from "../PortfolioLayout";

export const metadata = portfolioMetadata("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
    return <PortfolioLayout locale="ar">{children}</PortfolioLayout>;
}
