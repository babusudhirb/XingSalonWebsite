/** In place of a desktop menu that couldn't be fetched: a link to the page that lists the same things. */
export function MenuFallback({ id, href, label }: { id: string; href: string; label: string }) {
  return (
    <div id={id} className="absolute left-1/2 top-full -translate-x-1/2 rounded-b-card border border-ink/10 bg-cream p-2 shadow-lift">
      <a href={href} className="inline-flex min-h-11 items-center px-4 text-sm font-semibold text-berry underline-offset-4 hover:underline">
        {label}
      </a>
    </div>
  );
}
