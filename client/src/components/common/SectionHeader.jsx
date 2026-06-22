import { Link } from 'react-router-dom';
import Eyebrow from './Eyebrow.jsx';
import { IconArrowRight } from './icons.jsx';

// Section heading with optional eyebrow index, intro copy, and a right-aligned
// link. Asymmetric on desktop (heading left, link baseline-aligned right).
export default function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  linkTo,
  linkLabel,
  align = 'left',
  className = '',
}) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === 'center' ? 'text-center md:flex-col md:items-center' : ''
      } ${className}`}
    >
      <div className={`max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        {title && (
          <h2 className="mt-5 text-display-sm md:text-display-md text-balance">
            {title}
          </h2>
        )}
        {intro && <p className="mt-4 max-w-prose text-taupe">{intro}</p>}
      </div>

      {linkTo && (
        <Link
          to={linkTo}
          className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-charcoal whitespace-nowrap"
        >
          {linkLabel}
          <IconArrowRight
            width={16}
            height={16}
            className="transition-transform duration-300 ease-soft-out group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
