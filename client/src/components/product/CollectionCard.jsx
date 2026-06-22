import { Link } from 'react-router-dom';
import ImageFrame from '../common/ImageFrame.jsx';
import { IconArrowRight } from '../common/icons.jsx';

// Editorial collection tile — image with an overlaid label that lifts on hover.
export default function CollectionCard({ title, subtitle, image, to, ratio = '3 / 4', large = false }) {
  return (
    <Link to={to} className="group relative block overflow-hidden">
      <ImageFrame
        src={image}
        alt={title}
        ratio={ratio}
        imgClassName="group-hover:scale-[1.05]"
        sizes={large ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
      />
      {/* Bottom scrim for legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <div>
          {subtitle && (
            <span className="text-[10px] uppercase tracking-eyebrow text-ivory/80">
              {subtitle}
            </span>
          )}
          <h3 className={`font-display text-soft-white ${large ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
            {title}
          </h3>
        </div>
        <span className="mb-1 flex h-10 w-10 flex-none items-center justify-center rounded-full border border-ivory/50 text-ivory transition-all duration-300 group-hover:bg-ivory group-hover:text-charcoal">
          <IconArrowRight width={16} height={16} />
        </span>
      </div>
    </Link>
  );
}
