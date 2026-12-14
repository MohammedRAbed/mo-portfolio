// The artwork shares one coordinate system so the pen strokes stay aligned with the print.
export default function DevMarks() {
    return (
        <svg className="dev-marks" viewBox="0 0 560 540" fill="none" stroke="currentColor"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <g className="accent-strokes" strokeWidth="6" transform="translate(-17 -12)">
                <path d="M152 98q-20-5-35-4M165 77l-36-25M184 61l-11-32"/>
            </g>
            <g className="code-stroke" strokeWidth="5" transform="rotate(12 490 102)">
                <path d="M463 91l-18 16 19 10M493 76l-14 50M507 88l19 11-16 17" />
            </g>
            <g className="loop-arrow" transform="translate(-98 -24)" strokeWidth="3.5">
                <path pathLength="1" d="M-79 292C-49 312 12 322 25 292C39 259 -7 251 -7 284C-7 325 57 332 111 263" />
                <path pathLength="1" d="M78 271Q97 266 113 259L111 292" />
            </g>
            <g className="accent-strokes" strokeWidth="4">
                <path d="M508 400C511 422 524 435 546 438C524 441 511 454 508 476C505 454 492 441 470 438C492 435 505 422 508 400Z" />
                <path d="M542 387C544 397 549 402 559 404C549 406 544 411 542 421C540 411 535 406 525 404C535 402 540 397 542 387Z" />
            </g>
        </svg>
    );
}
