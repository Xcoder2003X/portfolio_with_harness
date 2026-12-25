import { getCvUrl } from '../api/client';
import type { Profile } from '../types/portfolio';
import { BuildSection } from './BuildSection';

type HeroProps = {
  profile: Profile;
  highlights: string[];
};

export function Hero({ profile, highlights }: HeroProps) {
  return (
    <BuildSection className="build-hero">
      <section className="section hero" id="hero" aria-label="Introduction">
        <div className="container hero-layout">
          <div className="hero-inner">
            <p className="eyebrow" data-build="1">
              <span className="eyebrow-line" aria-hidden="true" />
              Full-Stack / Cloud-DevOps / Applied AI
            </p>
            <p className="hero-name" data-build="2">{profile.name}</p>
            <h1 className="hero-title" data-build="3">
              <span className="hero-title-main">{profile.role}</span>
            </h1>
            <p className="hero-lead" data-build="4">{profile.pitch}</p>
            {profile.secondaryPitch ? <p className="hero-secondary muted" data-build="5">{profile.secondaryPitch}</p> : null}

            <div className="hero-actions" data-build="6">
              <a className="btn btn-primary" href="#contact">
                Contact me
              </a>
              <a className="btn btn-secondary" href={getCvUrl()} target="_blank" rel="noreferrer">
                Download CV <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="hero-meta muted" data-build="7">
              {profile.availability ? (
                <span className="availability">
                  <span className="availability-dot" aria-hidden="true" />
                  {profile.availability}
                </span>
              ) : null}
              {profile.email ? (
                <a className="hero-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              ) : null}
            </div>
          </div>

          <aside className="hero-panel" data-build="8" aria-label="Profile snapshot">
            <div className="hero-panel-card">
              <div className="hero-panel-bar">
                <span className="hero-panel-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="hero-panel-file">profile.ts</span>
              </div>
              <div className="hero-panel-body">
                <div className="hero-panel-row">
                  <span className="hp-key">name</span>
                  <span className="hp-val">{profile.name}</span>
                </div>
                <div className="hero-panel-row">
                  <span className="hp-key">focus</span>
                  <span className="hp-val">Full-Stack · Cloud/DevOps · Applied AI</span>
                </div>
                {profile.availability ? (
                  <div className="hero-panel-row">
                    <span className="hp-key">availability</span>
                    <span className="hp-val hp-accent">{profile.availability}</span>
                  </div>
                ) : null}
                {profile.email ? (
                  <div className="hero-panel-row">
                    <span className="hp-key">contact</span>
                    <span className="hp-val">{profile.email}</span>
                  </div>
                ) : null}
                {profile.spokenLanguages.length > 0 ? (
                  <div className="hero-panel-row">
                    <span className="hp-key">languages</span>
                    <span className="hp-val">{profile.spokenLanguages.join(' · ')}</span>
                  </div>
                ) : null}
              </div>
              {highlights.length > 0 ? (
                <div className="hero-panel-footer">
                  <p className="hero-panel-label">Core strengths</p>
                  <ul className="hero-panel-tags">
                    {highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </section>
    </BuildSection>
  );
}
