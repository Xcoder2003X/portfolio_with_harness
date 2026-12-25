import type { Experience as ExperienceItem } from '../types/portfolio';
import { BuildSection } from './BuildSection';
import { SectionState } from './SectionState';

type ExperienceProps = {
  items: ExperienceItem[];
};

export function Experience({ items }: ExperienceProps) {
  return (
    <BuildSection>
      <section className="section" id="experience" aria-labelledby="experience-title">
        <div className="container">
          <div className="section-heading" data-build="1">
            <p className="eyebrow">Career</p>
            <h2 className="section-title" id="experience-title">
              Experience
            </h2>
          </div>

          {items.length === 0 ? (
            <SectionState kind="empty" message="No experience entries yet." />
          ) : (
            <div className="timeline">
              {items.map((item, index) => (
                <article className="card timeline-item" key={`${item.company}-${item.role}-${item.dates}`} data-build={String(index + 2)}>
                  <div className="timeline-header">
                    <div>
                      <h3 className="card-title">{item.role}</h3>
                      <p className="timeline-company">{item.company}</p>
                    </div>
                    <p className="timeline-dates">{item.dates}</p>
                  </div>
                  {item.achievements.length > 0 ? (
                    <ul className="bullet-list">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </BuildSection>
  );
}
