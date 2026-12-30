import { Accordion } from '../ui/Accordion';
import { contactLabel } from '../../data/branches';
import { faqPath } from '../../data/content';
import { cn } from '../../lib/cn';
import { ArrowLink, Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/Decor';
import { Reveal } from '../ui/Primitives';
import { SectionHeader } from './SectionHeader';

interface FAQAccordionProps {
  title: string;
  items: ReadonlyArray<{ q: string; a: string; href?: string; linkLabel?: string }>;
  askHref: string;
  /** Needed when a page has more than one accordion. */
  idPrefix?: string;
  /** Adds the link to /faq under the questions. */
  allLink?: boolean;
  /** Starts with the first answer open. */
  openFirst?: boolean;
}

/** FAQ: heading and a WhatsApp prompt on the left, the accordion on the right. */
export function FAQAccordion({ title, items, askHref, idPrefix = 'faq', allLink = false, openFirst = false }: FAQAccordionProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
      <SectionHeader eyebrow="FAQs" title={title} className="max-lg:[&>div]:hidden lg:col-span-4">
        <p className="hidden text-sm text-muted lg:block">Still have questions?</p>
        <Button variant="outline" href={askHref} external arrow={false} className="hidden lg:mt-3 lg:inline-flex">
          <WhatsAppIcon className="size-4" />
          Ask us on WhatsApp
        </Button>
      </SectionHeader>
      <Reveal className="svc-card px-4 sm:px-7 lg:col-span-8">
        <Accordion items={items} idPrefix={idPrefix} openFirst={openFirst} />
        <p className={cn('flex flex-wrap items-center justify-between gap-x-4 py-2', !allLink && 'lg:hidden')}>
          <a href={askHref} target="_blank" rel="noopener noreferrer" aria-label={contactLabel(askHref, 'Ask us on WhatsApp')} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-berry underline-offset-4 hover:underline lg:hidden">
            <WhatsAppIcon className="size-4 shrink-0" />
            Ask on WhatsApp
          </a>
          {allLink && (
            <ArrowLink href={faqPath} className="ml-auto">
              All FAQs
            </ArrowLink>
          )}
        </p>
      </Reveal>
    </div>
  );
}
