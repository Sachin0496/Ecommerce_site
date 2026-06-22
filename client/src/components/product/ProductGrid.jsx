import ProductCard from './ProductCard.jsx';
import Reveal from '../common/Reveal.jsx';
import ImageFrame from '../common/ImageFrame.jsx';

// Skeleton card matching the real card's footprint (zero layout shift).
function SkeletonCard() {
  return (
    <div>
      <ImageFrame src={null} ratio="4 / 5" />
      <div className="space-y-2 px-1 pb-1 pt-4">
        <div className="h-3 w-1/3 bg-beige" />
        <div className="h-4 w-2/3 bg-beige" />
        <div className="h-3 w-1/4 bg-beige" />
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading, skeletonCount = 8, columns }) {
  const cols =
    columns ||
    'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  if (loading) {
    return (
      <div className={`grid gap-x-5 gap-y-10 ${cols}`}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="border border-sand py-24 text-center">
        <p className="font-display text-2xl text-charcoal">Nothing here yet</p>
        <p className="mt-2 text-sm text-taupe">
          Try adjusting your filters or search.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid gap-x-5 gap-y-10 ${cols}`}>
      {products.map((p, i) => (
        <Reveal key={p.id} delay={Math.min(i, 6) * 60}>
          <ProductCard product={p} priority={i < 4} />
        </Reveal>
      ))}
    </div>
  );
}
