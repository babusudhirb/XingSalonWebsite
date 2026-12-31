import type { KeyboardEvent } from 'react';
import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { menuName, menuOrder, popularServices, type ServiceCategory, visibleCategories } from '../../data/services';
import { from } from '../../lib/motionReady';
import { cn } from '../../lib/cn';
import { currentPage, serviceHref } from '../../lib/route';
import { pageContact } from '../../lib/contact';
import { ICONS } from '../service/icons';
import { WhatsAppIcon } from '../ui/Decor';

const PANEL_ID = 'services-menu';

function ServiceLinks({ category, onNavigate }: { category: ServiceCategory; onNavigate: () => void }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p id="services-needs" className="text-sm font-medium text-ink">
          Concern:
        </p>
        <ul aria-labelledby="services-needs" className="flex flex-wrap gap-2">
          {category.needs.map((need) => (
            <li key={need.label}>
              <a href={need.href} onClick={onNavigate} className="inline-flex min-h-9 items-center rounded-full border border-berry/30 px-3.5 text-sm font-medium text-berry transition-colors hover:border-berry hover:bg-blush">
                {need.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="ml-auto whitespace-nowrap text-xs font-medium text-golddeep">★ Popular</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {category.groups.map((group) => {
          const GroupIcon = ICONS[group.icon];
          return (
            <div key={group.key} className="min-w-0 rounded-xl border border-ink/10 bg-white/60 p-3">
              <a href={`${category.path}#${group.key}`} onClick={onNavigate} className="flex min-h-9 items-center gap-2 whitespace-nowrap rounded-md px-2 text-base font-semibold text-ink underline-offset-4 hover:text-berry hover:underline">
                <GroupIcon aria-hidden className="size-5 shrink-0 text-berry" strokeWidth={1.5} />
                {group.menuTitle}
              </a>
              <ul className="mt-1 space-y-0.5">
                {menuOrder(group.services).map((service) => {
                  const current = currentPage?.slug === service.slug;
                  const popular = popularServices.has(service.slug);
                  return (
                    <li key={service.slug}>
                      <a
                        href={serviceHref(service.slug)}
                        onClick={onNavigate}
                        aria-label={popular ? `${service.menuLabel}, popular` : service.menuLabel}
                        aria-current={current ? 'page' : undefined}
                        className={cn('flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm transition-colors hover:bg-blush focus-visible:bg-blush', current ? 'font-semibold text-berry' : 'font-medium text-ink')}
                      >
                        {menuName(service)}
                        {popular && (
                          <>
                            <span aria-hidden className="text-xs text-golddeep">★</span>
                            <span className="sr-only">Popular</span>
                          </>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </>
  );
}

interface ServicesPanelProps {
  tab: number;
  setTab: (tab: number) => void;
  focusTab: (tab: number) => void;
  show: () => void;
  hideSoon: () => void;
  close: () => void;
}

/** The open Services menu. In its own chunk with the catalogue it lists (see lazyMenus.ts). */
export default function ServicesPanel({ tab, setTab, focusTab, show, hideSoon, close }: ServicesPanelProps) {
  const contact = pageContact();
  const category = visibleCategories[tab];

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = e.key === 'ArrowDown' ? index + 1 : e.key === 'ArrowUp' ? index - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? visibleCategories.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const wrapped = (next + visibleCategories.length) % visibleCategories.length;
    setTab(wrapped);
    focusTab(wrapped);
  };

  return (
    <>
      {/* Dims the page under the panel; the header stays clear. A tap closes the menu. */}
      <div aria-hidden onClick={close} onMouseEnter={hideSoon} className="absolute inset-x-0 top-full h-screen bg-ink/30" />
      <m.div
        id={PANEL_ID}
        onMouseEnter={show}
        initial={from({ opacity: 0, y: -6 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="absolute inset-x-0 top-full flex max-h-[80vh] flex-col border-t border-ink/10 bg-cream shadow-lift"
      >
        {/* The lists scroll on short screens; the bar under them stays in view. */}
        <div className="min-h-0 overflow-y-auto">
          <div className="container-site grid grid-cols-[12rem_1fr] gap-6 py-5">
            <div role="tablist" aria-orientation="vertical" aria-label="Service categories" className="flex flex-col gap-1 border-r border-ink/10 pr-5">
              {visibleCategories.map((entry, i) => {
                const Icon = ICONS[entry.icon];
                const selected = i === tab;
                return (
                  <button
                    key={entry.key}
                    type="button"
                    role="tab"
                    id={`services-tab-${entry.key}`}
                    aria-selected={selected}
                    aria-controls={`${PANEL_ID}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(i)}
                    onMouseEnter={() => setTab(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={cn(
                      'flex min-h-14 items-center gap-3 rounded-xl px-3 text-left text-base font-medium transition-colors',
                      selected ? 'bg-berry text-cream' : 'text-ink hover:bg-blush',
                    )}
                  >
                    <Icon aria-hidden className="size-7 shrink-0" strokeWidth={1.5} />
                    {entry.title}
                  </button>
                );
              })}
            </div>
            <div role="tabpanel" id={`${PANEL_ID}-panel`} aria-labelledby={`services-tab-${category.key}`} tabIndex={0} className="min-w-0 outline-none">
              <ServiceLinks category={category} onNavigate={close} />
            </div>
          </div>
        </div>
        <div className="shrink-0 border-t border-ink/10">
          <div className="container-site flex items-center justify-between gap-4 py-3">
            <div className="flex items-center gap-5">
              <a href={category.path} onClick={close} className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-berry px-4 text-sm font-semibold text-cream transition-colors hover:bg-berrydark">
                View all {category.title}
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </a>
              <a href="/menu/xing-salons-menu-catalog-2026.pdf" target="_blank" rel="noopener noreferrer" onClick={close} className="inline-flex min-h-10 items-center whitespace-nowrap text-sm font-medium text-berry underline-offset-4 hover:underline">
                Full menu (PDF)
              </a>
            </div>
            <a
              href={contact.whatsappHref}
              aria-label={`Free consultation on WhatsApp, ${contact.whatsappName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-berry/30 px-4 text-sm font-medium text-ink transition-colors hover:border-berry hover:bg-blush"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-whatsapp" />
              Free consultation
            </a>
          </div>
        </div>
      </m.div>
    </>
  );
}
