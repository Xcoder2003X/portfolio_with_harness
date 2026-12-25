import { useEffect, useState } from 'react';
import './App.css';
import { getPortfolio } from './api/client';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { SectionState } from './components/SectionState';
import { Shorts } from './components/Shorts';
import { Skills } from './components/Skills';
import type { Portfolio } from './types/portfolio';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'empty' }
  | { status: 'ready'; data: Portfolio };

export function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    let active = true;

    getPortfolio()
      .then((data) => {
        if (!active) return;
        if (!data.profile || !data.profile.name) {
          setState({ status: 'empty' });
          return;
        }
        setState({ status: 'ready', data });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : 'Unable to load portfolio.';
        setState({ status: 'error', message });
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#hero" aria-label="Go to top">
            Ayoub Ait Chikh
          </a>
          <div className="header-actions">
            <nav aria-label="Primary" className="nav">
              <a href="#projects">Projects</a>
              {state.status === 'ready' && (state.data.shorts?.length ?? 0) > 0 ? <a href="#shorts">Shorts</a> : null}
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#education">Education</a>
              <a href="#contact">Contact</a>
            </nav>
            <button
              type="button"
              className="skip-anim-btn"
              onClick={() => window.dispatchEvent(new Event('portfolio:skip-animation'))}
            >
              Skip animation
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {state.status === 'loading' ? (
          <section className="section hero" aria-label="Loading portfolio">
            <div className="container">
              <SectionState kind="loading" message="Loading portfolio..." />
            </div>
          </section>
        ) : null}

        {state.status === 'error' ? (
          <section className="section hero" aria-label="Portfolio error">
            <div className="container">
              <SectionState
                kind="error"
                message={`Could not load portfolio data. ${state.message}`}
              />
            </div>
          </section>
        ) : null}

        {state.status === 'empty' ? (
          <section className="section hero" aria-label="Portfolio empty">
            <div className="container">
              <SectionState kind="empty" message="No portfolio content is available yet." />
            </div>
          </section>
        ) : null}

        {state.status === 'ready' ? (
          <>
            <Hero profile={state.data.profile} highlights={state.data.highlights} />
            <Projects projects={state.data.projects} />
            <Shorts items={state.data.shorts ?? []} />
            <Experience items={state.data.experience} />
            <Skills skills={state.data.skills} />
            <Education items={state.data.education} certifications={state.data.certifications} />
            <Contact email={state.data.profile.email} />
          </>
        ) : null}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">
            <span className="footer-name">Ayoub Ait Chikh</span>
            <span className="footer-sep" aria-hidden="true">/</span>
            <span className="muted">Full-Stack &amp; Cloud/DevOps Engineer</span>
          </p>
          <div className="footer-meta">
            <span className="muted">Open to Casablanca and remote</span>
            {state.status === 'ready' && state.data.profile.email ? (
              <a className="footer-link" href={`mailto:${state.data.profile.email}`}>
                {state.data.profile.email}
              </a>
            ) : null}
          </div>
        </div>
      </footer>
    </div>
  );
}
