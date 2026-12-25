import type { Skills as SkillsData } from '../types/portfolio';
import { BuildSection } from './BuildSection';
import { SectionState } from './SectionState';

type SkillsProps = {
  skills: SkillsData;
};

const GROUPS: Array<{ key: keyof SkillsData; label: string }> = [
  { key: 'languages', label: 'Languages' },
  { key: 'backendAndApis', label: 'Backend & APIs' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'databases', label: 'Databases' },
  { key: 'devopsAndSecurity', label: 'DevOps & Security' },
  { key: 'cloud', label: 'Cloud' },
  { key: 'aiAndData', label: 'AI & Data' },
  { key: 'monitoring', label: 'Monitoring' },
];

export function Skills({ skills }: SkillsProps) {
  const visibleGroups = GROUPS.filter((group) => skills[group.key].length > 0);

  return (
    <BuildSection>
      <section className="section" id="skills" aria-labelledby="skills-title">
        <div className="container">
          <div className="section-heading" data-build="1">
            <p className="eyebrow">Capabilities</p>
            <h2 className="section-title" id="skills-title">
              Skills
            </h2>
          </div>

          {visibleGroups.length === 0 ? (
            <SectionState kind="empty" message="No skills listed yet." />
          ) : (
            <div className="skills-grid">
              {visibleGroups.map((group, index) => (
                <div className="card skill-card" key={group.key} data-build={String(index + 2)}>
                  <h3 className="skill-group-title">{group.label}</h3>
                  <ul className="tag-list" aria-label={group.label}>
                    {skills[group.key].map((item) => (
                      <li className="tag" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </BuildSection>
  );
}
