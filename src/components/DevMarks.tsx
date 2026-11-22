import { Braces, CodeXml, Database, GitBranch, Terminal } from "lucide-react";

export default function DevMarks() {
    return (
        <div className="dev-marks" aria-hidden="true">
            <Terminal className="dev-mark terminal-mark" strokeWidth={1.05} />
            <Braces className="dev-mark braces-mark" strokeWidth={1.05} />
            <Database className="dev-mark database-mark" strokeWidth={1.05} />
            <GitBranch className="dev-mark branch-mark" strokeWidth={1.05} />
            <CodeXml className="dev-mark code-mark" strokeWidth={1.05} />
        </div>
    );
}
