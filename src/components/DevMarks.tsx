function Block({ x, y, orange = false }: { x: number; y: number; orange?: boolean }) {
    return (
        <g transform={`translate(${x} ${y})`} fill={orange ? "var(--orange)" : "currentColor"}>
            <g className="block-face" stroke="var(--paper)" strokeWidth="3">
                <path d="M0 0 54 -30 108 0 54 30Z" />
                <path d="M0 0 54 30V92L0 62Z" fillOpacity=".66" />
                <path d="M108 0 54 30V92L108 62Z" fillOpacity=".88" />
            </g>
        </g>
    );
}

function CubeStack() {
    return (
        <>
            <Block x={0} y={0} />
            <Block x={108} y={0} />
            <Block x={54} y={30} />
            <Block x={54} y={-49} orange />
        </>
    );
}

export function CornerCubes({ stacked = false }: { stacked?: boolean }) {
    return (
        <svg className="corner-cubes" data-reveal="cubes" viewBox="0 -82 222 210" aria-hidden="true">
            {stacked ? (
                <CubeStack />
            ) : (
                <>
                    <Block x={8} y={24} />
                    <g transform="translate(132 -39) scale(.72)">
                        <Block x={0} y={0} orange />
                    </g>
                    <path fill="currentColor" d="M62 -51h18v18H62zM171 74h13v13h-13z" />
                </>
            )}
        </svg>
    );
}

export default function DevMarks() {
    return (
        <svg className="dev-marks" viewBox="0 0 560 540" aria-hidden="true">
            <g className="pixels">
                <path d="M65 72h9v9h-9zM92 115h16v16H92zM535 57h8v8h-8zM490 300h12v12h-12zM5 369h9v9H5z" />
                <path fill="var(--orange)" d="M55 108h15v15H55zM466 50h11v11h-11zM543 268h17v17h-17zM120 320h12v12h-12z" />
            </g>
            <g transform="translate(426 132) scale(.63)">
                <CubeStack />
            </g>
            <g transform="translate(32 282) scale(.64)">
                <Block x={0} y={0} />
            </g>
        </svg>
    );
}
