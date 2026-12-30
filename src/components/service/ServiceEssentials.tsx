import { Check, Clock3, MapPin, Sparkles } from 'lucide-react';
import { locations } from '../../data/branches';
import type { ServicePageContent } from '../../data/pages/types';
import type { ServiceCategory } from '../../data/services';
import { serviceDurations } from '../../data/serviceDurations';

interface ServiceEssentialsProps {
  page: ServicePageContent;
  category: ServiceCategory;
}

const roleFor = (category: string) => (category.includes('Nail') ? 'nail technician' : category.includes('Skin') ? 'therapist' : 'stylist');

/**
 * The one place a service page says who it suits, how long it takes and where: suitability, consultation and
 * outcome notes are not repeated further down.
 */
export function ServiceEssentials({ page, category }: ServiceEssentialsProps) {
  const { audience } = page;
  const role = roleFor(category.title);
  const timing = serviceDurations[page.slug] ?? page.process?.duration ?? `Your ${role} confirms the time before starting.`;

  return (
    <section aria-labelledby="service-essentials" className="border-b border-ink/10 bg-cream py-9 sm:py-12">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">Before You Book</p>
          <h2 id="service-essentials" className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">Plan Your Visit</h2>
        </div>
        <div className={`mt-7 grid gap-4 ${audience ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2'}`}>
          {audience && (
            <article className="svc-card p-5 md:col-span-2">
              <span className="grid size-10 place-items-center rounded-full bg-blush text-berry"><Sparkles aria-hidden className="size-5" /></span>
              <h3 className="mt-4 font-semibold text-ink">{audience.title}</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">{audience.items.map((item) => <li key={item} className="flex gap-2"><Check aria-hidden className="mt-1 size-3.5 shrink-0 text-berry" />{item}</li>)}</ul>
              <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-relaxed text-muted">{audience.note}</p>
            </article>
          )}
          <article className="svc-card p-5">
            <span className="grid size-10 place-items-center rounded-full bg-blush text-berry"><Clock3 aria-hidden className="size-5" /></span>
            <h3 className="mt-4 font-semibold text-ink">Estimated appointment time</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{timing}</p>
          </article>
          <article className="svc-card p-5">
            <span className="grid size-10 place-items-center rounded-full bg-blush text-berry"><MapPin aria-hidden className="size-5" /></span>
            <h3 className="mt-4 font-semibold text-ink">Available at</h3>
            <ul className="mt-1 text-sm leading-relaxed">{locations.map((location) => <li key={location.id}><a href={location.path} className="inline-flex min-h-11 items-center text-berry underline-offset-4 hover:underline lg:min-h-8">{location.name}</a></li>)}</ul>
          </article>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted">Results vary with your starting point. Your {role} checks suitability and confirms the plan before starting.</p>
      </div>
    </section>
  );
}
