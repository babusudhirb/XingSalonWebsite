import { Children, isValidElement, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { contactLabel } from '../../data/branches';
import { cn } from '../../lib/cn';

/** The words inside a button, icons left out. */
const wordsIn = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) => (typeof child === 'string' || typeof child === 'number' ? child : isValidElement<{ children?: ReactNode; 'aria-hidden'?: boolean }>(child) && !child.props['aria-hidden'] ? wordsIn(child.props.children) : ''))
    .join('');

const variants = {
  primary: 'bg-berry text-cream hover:bg-berrydark',
  outline: 'border border-berry text-berry hover:bg-berry hover:text-cream',
  light: 'bg-cream text-berry hover:bg-blush',
  outlineLight: 'border border-cream/50 text-cream hover:bg-cream hover:text-ink',
} as const;

const sizes = {
  sm: 'min-h-12 px-4 py-2 text-[0.9375rem] md:text-sm lg:min-h-11',
  md: 'min-h-12 px-4 py-3 text-[0.9375rem] min-[390px]:px-5 md:px-6 md:text-sm',
} as const;

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Kept for older call sites: every button is pill-shaped now. */
  pill?: boolean;
  arrow?: boolean;
  /** Let a long label wrap onto two lines instead of forcing one. */
  wrap?: boolean;
  href?: string;
  /** Open `href` in a new tab. */
  external?: boolean;
  /** For external links; defaults to "noopener noreferrer". */
  rel?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = true,
  wrap = false,
  href,
  external = false,
  rel = 'noopener noreferrer',
  type = 'button',
  onClick,
  className,
}: ButtonProps) {
  const classes = cn(
    'group/btn inline-flex max-w-full items-center justify-center gap-2 font-medium [&_svg]:shrink-0',
    wrap ? 'text-center' : 'whitespace-nowrap',
    'transition duration-200 active:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100',
    'rounded-full',
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1 motion-reduce:transition-none"
        />
      )}
    </>
  );

  return href ? (
    // A Call, WhatsApp or Directions button says which salon it reaches.
    <a href={href} onClick={onClick} className={classes} aria-label={contactLabel(href, wordsIn(children))} {...(external && { target: '_blank', rel })}>
      {content}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

interface ArrowLinkProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}

/** Inline text link with a sliding arrow, e.g. "View All Services →". */
export function ArrowLink({ children, href, external, onClick, className }: ArrowLinkProps) {
  const classes = cn(
    'group/link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-berry underline-offset-4 hover:underline lg:min-h-0',
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover/link:translate-x-1 motion-reduce:transition-none"
      />
    </>
  );

  return href ? (
    <a href={href} onClick={onClick} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
