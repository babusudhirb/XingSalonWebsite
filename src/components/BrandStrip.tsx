import { useEffect, useRef, type CSSProperties } from 'react';
import { brandStrip, type Brand } from '../data/brands';
import { cn } from '../lib/cn';

/** Enough items that one group is wider than any screen, so the loop never shows a gap. */
const MIN_ITEMS = 10;

function BrandItem({ brand, copy }: { brand: Brand; copy: boolean }) {
  const { name, logo } = brand;
  return (
    <li className="brand-item" data-copy={copy || undefined} aria-hidden={copy || undefined}>
      <span className="brand-logo">
        {logo ? (
          <img
            src={logo.src}
            // The name is written under the logo, so the picture itself stays silent.
            alt=""
            width={logo.width}
            height={logo.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={cn(!logo.original && 'brand-mono')}
            style={{ '--logo-scale': logo.scale ?? 1 } as CSSProperties}
          />
        ) : (
          <span className="brand-word">{name}</span>
        )}
      </span>
      {logo && <span className="brand-name">{name}</span>}
    </li>
  );
}

/** Brand logos drifting right to left (styles in index.css). Pauses under a mouse, a held finger, and off screen. */
export function BrandStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const { title, text, brands } = brandStrip;

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        el.toggleAttribute('data-away', !entry.isIntersecting);
        // Logos waiting past the edge would otherwise load only as they drift in.
        if (entry.isIntersecting) for (const logo of el.querySelectorAll('img')) logo.loading = 'eager';
      },
      { rootMargin: '200px 0px' },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  if (!brands.length) return null;
  const group = Array.from({ length: Math.ceil(MIN_ITEMS / brands.length) }, () => brands).flat();
  const hold = (on: boolean) => () => strip.current?.toggleAttribute('data-held', on);

  return (
    <section aria-labelledby="brands-title" className="brand-strip">
      <h2 id="brands-title" className="text-center font-display text-xl font-medium leading-tight text-ink md:text-2xl">
        {title}
      </h2>
      <p className="mt-1 text-balance px-2 text-center text-[clamp(0.6875rem,3.1vw,0.875rem)] leading-snug text-muted md:text-sm">{text}</p>
      <div ref={strip} className="brand-window" onTouchStart={hold(true)} onTouchEnd={hold(false)} onTouchCancel={hold(false)}>
        <div className="brand-track">
          {[0, 1].map((half) => (
            <ul key={half} className="brand-group" data-copy={half > 0 || undefined} aria-hidden={half > 0 || undefined}>
              {group.map((brand, i) => (
                <BrandItem key={i} brand={brand} copy={half === 0 && i >= brands.length} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
