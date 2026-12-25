import { useMemo, useState } from 'react';
import type { ShortItem } from '../types/portfolio';
import { BuildSection } from './BuildSection';

type ShortsProps = {
  items: ShortItem[];
};

function extractTikTokVideoId(url: string): string | null {
  const match = url.match(/\/video\/(\d+)/);
  return match ? match[1] : null;
}

type PreparedShort = ShortItem & { videoId: string };

export function Shorts({ items }: ShortsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const shorts = useMemo<PreparedShort[]>(() => {
    const out: PreparedShort[] = [];
    for (const item of items) {
      const videoId = extractTikTokVideoId(item.url);
      if (!videoId) {
        console.warn('Skipping invalid TikTok short link (no video id):', item.url);
        continue;
      }
      if (!item.title || !item.cover || !item.url) {
        console.warn('Skipping invalid short entry (missing fields):', item);
        continue;
      }
      out.push({ ...item, videoId });
    }
    return out;
  }, [items]);

  if (shorts.length === 0) {
    return null;
  }

  return (
    <BuildSection>
      <section className="section" id="shorts" aria-labelledby="shorts-title">
        <div className="container">
          <div className="section-heading" data-build="1">
            <p className="eyebrow">Shorts</p>
            <h2 className="section-title" id="shorts-title">
              Shorts
            </h2>
            <p className="muted contact-intro">Quick technical videos and practical AI/dev notes.</p>
          </div>

          <div className="shorts-grid">
            {shorts.map((item, index) => {
              const isActive = activeId === item.videoId;
              return (
                <article className="card short-card" key={item.videoId} data-build={String(index + 2)}>
                  <div className="short-media">
                    {isActive ? (
                      <iframe
                        className="short-iframe"
                        src={`https://www.tiktok.com/player/v1/${item.videoId}?autoplay=1`}
                        title={item.title}
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : (
                      <button
                        type="button"
                        className="short-cover-btn"
                        onClick={() => setActiveId(item.videoId)}
                        aria-label={`Play ${item.title}`}
                      >
                        <img className="short-cover" src={item.cover} alt="" loading="lazy" decoding="async" width={360} height={640} />
                        <span className="short-play" aria-hidden="true">
                          <span className="short-play-icon" />
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="short-body">
                    <h3 className="short-title">{item.title}</h3>
                    <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                      Watch on TikTok <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </BuildSection>
  );
}
