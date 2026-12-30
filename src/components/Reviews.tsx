import { Star } from 'lucide-react';
import { reviews } from '../data/content';
import { cn } from '../lib/cn';
import { Eyebrow, Reveal } from './ui/Primitives';
import { SnapRow } from './ui/SnapRow';

const STARS = [0, 1, 2, 3, 4];

function Stars({ size }: { size: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="flex shrink-0 gap-0.5 text-gold">
      {STARS.map((i) => (
        <Star key={i} aria-hidden className={cn('fill-current', size)} />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: (typeof reviews.items)[number] }) {
  const [before, after] = review.quote.split(review.highlight);
  return (
    <figure className="flex h-full flex-col rounded-card bg-white p-4 shadow-soft lg:p-5">
      <div className="flex items-center justify-between gap-2">
        <Stars size="size-3.5" />
        <span className="text-[0.8125rem] leading-none text-muted">{reviews.source}</span>
      </div>
      <blockquote className="mb-3 mt-2 font-display text-[1rem] font-medium leading-[1.45] text-ink lg:text-[1.125rem]">
        “{before}
        <span className="font-semibold text-berry">{review.highlight}</span>
        {after}”
      </blockquote>
      <figcaption className="mt-auto flex items-baseline justify-between gap-x-2 border-t border-ink/10 pt-2.5 text-[0.8125rem] leading-snug">
        <span className="font-semibold text-ink">{review.name}</span>
        <span className="text-muted">{review.service}</span>
      </figcaption>
    </figure>
  );
}

/** The client reviews: the rating on one line, then every review in a row that slides left without end. */
export function Reviews() {
  return (
    <section data-gallery id="reviews" className="relative overflow-hidden bg-blush py-10">
      <div className="container-site">
        <Reveal className="flex flex-col items-center">
          <Eyebrow as="h2">{reviews.eyebrow}</Eyebrow>
          <div className="mt-1.5 flex items-center justify-center gap-2 sm:gap-3">
            <span className="font-display text-[1.75rem] font-semibold lining-nums leading-none text-ink sm:text-4xl">{reviews.rating}</span>
            <Stars size="size-3 sm:size-4" />
            <span className="whitespace-nowrap text-[0.8125rem] tracking-tight text-muted sm:text-sm sm:tracking-normal">{reviews.ratingLabel}</span>
          </div>
        </Reveal>
        <div className="mt-4 lg:mt-6">
          <SnapRow carousel autoPlayMs={4_500} itemWidth="w-[80vw] md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]" label="Client reviews">
            {reviews.items.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </SnapRow>
        </div>
      </div>
    </section>
  );
}
