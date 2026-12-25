import type { Project } from '../types/portfolio';
import { BuildSection } from './BuildSection';
import { SectionState } from './SectionState';

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <BuildSection>
      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-heading" data-build="1">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title" id="projects-title">
              Projects
            </h2>
          </div>

          {projects.length === 0 ? (
            <SectionState kind="empty" message="No projects to show yet." />
          ) : (
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={`${project.title}-${project.year}`} data-build={String(index + 2)}>
                  <div className="project-card-top">
                    <div className="project-index" aria-hidden="true">
                      <span className="project-index-num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="project-index-line" />
                    </div>
                    <div className="project-head">
                      <div className="project-title-wrap">
                        <p className="project-kind">{index === 0 ? 'Featured build' : 'Project'}</p>
                        <h3 className="card-title">{project.title}</h3>
                      </div>
                      {project.year ? <p className="project-year">{project.year}</p> : null}
                    </div>
                  </div>

                  <div className="project-body">
                    {project.problem ? (
                      <div className="project-block">
                        <p className="label">Problem</p>
                        <p className="project-problem">{project.problem}</p>
                      </div>
                    ) : null}

                    {project.whatIDid ? (
                      <div className="project-block">
                        <p className="label">What I did</p>
                        <p className="project-detail">{project.whatIDid}</p>
                      </div>
                    ) : null}
                  </div>

                  <div className="project-footer">
                    {project.stack.length > 0 ? (
                      <ul className="tag-list" aria-label={`${project.title} stack`}>
                        {project.stack.map((item) => (
                          <li className="tag" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="project-links">
                      {project.links.code ? (
                        <a className="text-link" href={project.links.code} target="_blank" rel="noreferrer">
                          <span>Source code</span>
                          <span className="text-link-arrow" aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {project.links.live ? (
                        <a className="text-link" href={project.links.live} target="_blank" rel="noreferrer">
                          <span>Live demo</span>
                          <span className="text-link-arrow" aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {!project.links.code && !project.links.live ? (
                        <span className="muted small project-no-link">Links available on request.</span>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </BuildSection>
  );
}
