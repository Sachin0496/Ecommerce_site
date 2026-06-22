import { Link } from 'react-router-dom';
import ImageFrame from '../common/ImageFrame.jsx';
import { formatPrice } from '../../utils/format.js';

// Premium, minimal card: hairline border, soft hover lift, image zoom on hover.
// No discount stickers, no heavy shadows.
export default function ProductCard({ product, priority = false }) {
  const soldOut = product.stockStatus === 'Out of Stock';

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block border border-transparent transition-all duration-500 ease-soft-out hover:border-sand"
    >
      <div className="relative overflow-hidden">
        <ImageFrame
          src={product.primaryImage}
          alt={product.images?.[0]?.alt || `${product.name} — SHONA GARMENTS`}
          ratio="4 / 5"
          eager={priority}
          imgClassName="group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {soldOut && (
          <span className="absolute left-3 top-3 bg-charcoal/85 px-3 py-1 text-[10px] uppercase tracking-wide text-soft-white">
            Sold out
          </span>
        )}
      </div>

      <div className="px-1 pb-1 pt-4">
        <p className="text-[11px] uppercase tracking-wide text-taupe">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-lg leading-snug text-charcoal transition-colors group-hover:text-bronze">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-charcoal">{formatPrice(product.price)}</span>
          {product.sizes?.length > 0 && (
            <span className="text-[11px] uppercase tracking-wide text-taupe">
              {product.sizes.slice(0, 4).join(' · ')}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
