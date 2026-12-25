import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';

type BuildSectionProps = {
  children: ReactNode;
  className?: string;
};

type Agent = {
  name: string;
  color: string;
};

const AGENTS: Agent[] = [
  { name: 'Design agent', color: '#4cc9a6' },
  { name: 'Code agent', color: '#7dd3fc' },
];

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isSmallScreen(): boolean {
  return window.matchMedia('(max-width: 640px)').matches;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function BuildSection({ children, className }: BuildSectionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const playedRef = useRef(false);
  const playingRef = useRef(false);
  const animationsRef = useRef<Animation[]>([]);
  const timeoutsRef = useRef<number[]>([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const overlay = overlayRef.current;
    if (!root || !overlay) return;

    const blocks = Array.from(root.querySelectorAll<HTMLElement>('[data-build]')).sort(
      (a, b) => Number(a.dataset.build ?? 0) - Number(b.dataset.build ?? 0),
    );

    const revealAll = () => {
      animationsRef.current.forEach((a) => a.cancel());
      animationsRef.current = [];
      timeoutsRef.current.forEach((t) => window.clearTimeout(t));
      timeoutsRef.current = [];
      blocks.forEach((block) => {
        block.style.opacity = '1';
        block.style.clipPath = 'none';
        block.style.transform = 'none';
        block.removeAttribute('data-build-state');
      });
      overlay.innerHTML = '';
      overlay.style.display = 'none';
      root.dataset.buildDone = 'true';
      playedRef.current = true;
      playingRef.current = false;
    };

    if (prefersReducedMotion() || blocks.length === 0) {
      revealAll();
      return;
    }

    overlay.style.display = 'none';
    const rect = root.getBoundingClientRect();
    const nearViewport = rect.top < window.innerHeight && rect.bottom > -100;
    if (nearViewport) {
      blocks.forEach((block) => {
        block.style.opacity = '0';
        block.style.clipPath = 'inset(0 0 12% 0)';
        block.setAttribute('data-build-state', 'pending');
      });
      overlay.style.display = 'block';
    }

    const finishNow = () => {
      if (playedRef.current) return;
      revealAll();
    };

    const onHashChange = () => finishNow();
    const onSkip = () => finishNow();
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('portfolio:skip-animation', onSkip);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3 && !playedRef.current && !playingRef.current) {
          void play();
        }
        if (!entry.isIntersecting && playingRef.current) {
          finishNow();
        }
      },
      { threshold: [0, 0.3, 0.6] },
    );

    observer.observe(root);

    if (window.location.hash && window.location.hash === `#${root.id}`) {
      window.requestAnimationFrame(() => finishNow());
    }

    const failsafe = window.setTimeout(() => {
      if (!playedRef.current) {
        const r = root.getBoundingClientRect();
        const inView = r.top < window.innerHeight && r.bottom > 0;
        if (inView) revealAll();
      }
    }, 4000);
    timeoutsRef.current.push(failsafe);

    const play = async () => {
      if (playedRef.current || playingRef.current) return;
      playingRef.current = true;
      root.dataset.buildDone = 'false';

      const rootRect = root.getBoundingClientRect();
      const small = isSmallScreen();
      const agentCount = small ? 1 : 2;
      const agents = AGENTS.slice(0, agentCount);
      const totalDuration = 2200;
      const perBlock = Math.max(220, Math.floor((totalDuration - 500) / Math.max(blocks.length, 1)));

      blocks.forEach((block) => {
        block.style.opacity = '0';
        block.style.clipPath = 'inset(0 0 12% 0)';
        block.setAttribute('data-build-state', 'pending');
      });
      overlay.style.display = 'block';
      overlay.style.opacity = '1';
      overlay.innerHTML = '';

      const wireframes: HTMLDivElement[] = blocks.map((block) => {
        const r = block.getBoundingClientRect();
        const w = document.createElement('div');
        w.className = 'build-wireframe';
        w.style.left = `${r.left - rootRect.left}px`;
        w.style.top = `${r.top - rootRect.top}px`;
        w.style.width = `${r.width}px`;
        w.style.height = `${r.height}px`;
        overlay.appendChild(w);
        return w;
      });

      const wireAnim = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        fill: 'forwards',
        easing: 'ease-out',
      });
      animationsRef.current.push(wireAnim);

      const cursors = agents.map((agent, index) => {
        const el = document.createElement('div');
        el.className = 'build-cursor';
        el.style.setProperty('--cursor-color', agent.color);
        el.innerHTML = `<span class="build-cursor-pointer"></span><span class="build-cursor-tag">${agent.name}</span>`;
        overlay.appendChild(el);
        const startX = index === 0 ? -40 : rootRect.width + 40;
        const startY = index === 0 ? 20 : Math.max(40, rootRect.height * 0.2);
        el.style.transform = `translate(${startX}px, ${startY}px)`;
        return { el, agent, x: startX, y: startY };
      });

      const moveCursor = (cursor: { el: HTMLDivElement; x: number; y: number }, toX: number, toY: number, duration: number) => {
        const midX = (cursor.x + toX) / 2 + (small ? 18 : 50) * (cursor.x < toX ? -1 : 1);
        const midY = (cursor.y + toY) / 2 - (small ? 20 : 40);
        const anim = cursor.el.animate(
          [
            { transform: `translate(${cursor.x}px, ${cursor.y}px)` },
            { transform: `translate(${midX}px, ${midY}px)`, offset: 0.55 },
            { transform: `translate(${toX}px, ${toY}px)` },
          ],
          { duration, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
        );
        animationsRef.current.push(anim);
        cursor.x = toX;
        cursor.y = toY;
        return anim.finished.catch(() => undefined);
      };

      const revealBlock = async (block: HTMLElement, wireframe: HTMLDivElement, cursor: { el: HTMLDivElement; x: number; y: number }) => {
        const r = block.getBoundingClientRect();
        const rr = root.getBoundingClientRect();
        const targetX = clamp(r.left - rr.left + Math.min(40, r.width * 0.2), 8, rr.width - 80);
        const targetY = clamp(r.top - rr.top + Math.min(24, r.height * 0.2), 8, rr.height - 40);

        await moveCursor(cursor, targetX, targetY, Math.min(380, perBlock));

        wireframe.classList.add('active');
        const selectAnim = wireframe.animate(
          [{ boxShadow: '0 0 0 0 rgba(76,201,166,0.0)' }, { boxShadow: '0 0 0 3px rgba(76,201,166,0.18)' }, { boxShadow: '0 0 0 0 rgba(76,201,166,0.0)' }],
          { duration: 180, easing: 'ease-out' },
        );
        animationsRef.current.push(selectAnim);

        block.setAttribute('data-build-state', 'visible');
        const blockAnim = block.animate(
          [
            { opacity: 0, clipPath: 'inset(0 0 14% 0)', transform: 'translateY(8px)' },
            { opacity: 1, clipPath: 'inset(0 0 0 0)', transform: 'translateY(0px)' },
          ],
          { duration: 260, easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)', fill: 'forwards' },
        );
        animationsRef.current.push(blockAnim);
        await blockAnim.finished.catch(() => undefined);
        block.style.opacity = '1';
        block.style.clipPath = 'none';
        block.style.transform = 'none';

        const headings = Array.from(block.querySelectorAll<HTMLElement>('h1,h2,h3,.eyebrow,.hero-name'));
        headings.forEach((h) => {
          const ha = h.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
            duration: 280,
            easing: 'steps(18, end)',
            fill: 'forwards',
          });
          animationsRef.current.push(ha);
        });

        await new Promise<void>((resolve) => {
          const t = window.setTimeout(resolve, small ? 40 : 80);
          timeoutsRef.current.push(t);
        });

        wireframe.classList.remove('active');
        wireframe.classList.add('done');
      };

      await Promise.all(
        cursors.map((cursor, index) => {
          const targetX = index === 0 ? 24 : rootRect.width - 120;
          const targetY = index === 0 ? 24 : 36;
          return moveCursor(cursor, targetX, targetY, 260);
        }),
      );

      for (let i = 0; i < blocks.length; i++) {
        const cursor = cursors[i % cursors.length];
        // eslint-disable-next-line no-await-in-loop
        await revealBlock(blocks[i], wireframes[i], cursor);
      }

      await Promise.all(
        cursors.map((cursor, index) => {
          const outX = index === 0 ? -60 : rootRect.width + 80;
          const outY = index === 0 ? -20 : Math.max(20, rootRect.height * 0.15);
          return moveCursor(cursor, outX, outY, 260);
        }),
      );

      const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards', easing: 'ease-in' });
      animationsRef.current.push(fadeOut);
      await fadeOut.finished.catch(() => undefined);

      overlay.innerHTML = '';
      overlay.style.display = 'none';
      root.dataset.buildDone = 'true';
      playedRef.current = true;
      playingRef.current = false;
    };

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('portfolio:skip-animation', onSkip);
      animationsRef.current.forEach((a) => a.cancel());
      timeoutsRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div ref={rootRef} className={['build-section', className].filter(Boolean).join(' ')}>
      <div ref={overlayRef} className="build-overlay" aria-hidden="true" />
      {children}
    </div>
  );
}
