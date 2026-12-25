import type { Education as EducationItem } from '../types/portfolio';
import { BuildSection } from './BuildSection';
import { SectionState } from './SectionState';

type EducationProps = {
  items: EducationItem[];
  certifications: string[];
};

export function Education({ items, certifications }: EducationProps) {
  return (
    <BuildSection>
      <section className="section" id="education" aria-labelledby="education-title">
        <div className="container">
          <div className="section-heading" data-build="1">
            <p className="eyebrow">Background</p>
            <h2 className="section-title" id="education-title">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="education-layout">
            <div data-build="2">
              <h3 className="subsection-title">Education</h3>
              {items.length === 0 ? (
                <SectionState kind="empty" message="No education entries yet." />
              ) : (
                <div className="stack">
                  {items.map((item) => (
                    <article className="card" key={`${item.degree}-${item.school}`}>
                      <div className="timeline-header">
                        <div>
                          <h4 className="card-title card-title-sm">{item.degree}</h4>
                          <p className="timeline-company">{item.school}</p>
                        </div>
                        <p className="timeline-dates">{item.dates}</p>
                      </div>
                      {item.notes ? <p className="muted small">{item.notes}</p> : null}
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div data-build="3">
              <h3 className="subsection-title">Certifications</h3>
              {certifications.length === 0 ? (
                <SectionState kind="empty" message="No certifications listed yet." />
              ) : (
                <ul className="card cert-list">
                  {certifications.map((cert) => (
                    <li key={cert} className="cert-item">
                      <span className="cert-dot" aria-hidden="true" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </BuildSection>
  );
}
