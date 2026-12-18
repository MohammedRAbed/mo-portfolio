export default function SectionTitle({ children, reveal }: {
    children: string;
    reveal?: boolean;
}) {
    return (
        <h2 className="section-title" data-reveal={reveal ? "" : undefined}>
            {children}
        </h2>
    );
}
