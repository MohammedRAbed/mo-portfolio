export default function SkillChips({ skills, label }: { skills: readonly string[]; label: string }) {
    return (
        <ul className="skill-chips" aria-label={label}>
            {skills.map((skill) => <li key={skill} className="skill-chip"><bdi lang="en" dir="ltr">{skill}</bdi></li>)}
        </ul>
    );
}
