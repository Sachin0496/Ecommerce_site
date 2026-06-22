import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Button from '../../components/common/Button.jsx';
import ImageFrame from '../../components/common/ImageFrame.jsx';
import PageLoader from '../../components/common/PageLoader.jsx';
import { IconMinus, IconPlus, IconWhatsApp, IconCheck, IconArrowRight } from '../../components/common/icons.jsx';
import { useProduct, useSettings } from '../../services/queries.js';
import { useCart } from '../../store/cart.js';
import { formatPrice } from '../../utils/format.js';
import { whatsappLink, buildProductMessage } from '../../utils/whatsapp.js';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = useProduct(slug);
  const { data: settings } = useSettings();
  const addItem = useCart((s) => s.addItem);

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const sizes = product?.sizes || [];
  const colors = product?.colors || [];
  const needsSize = sizes.length > 0;
  const needsColor = colors.length > 0;
  const soldOut = product?.stockStatus === 'Out of Stock';
  const ready = (!needsSize || size) && (!needsColor || color) && !soldOut;

  const lineItem = useMemo(
    () =>
      product && {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.primaryImage,
        size,
        color,
        quantity: qty,
      },
    [product, size, color, qty]
  );

  if (isLoading) return <PageLoader />;
  if (isError || !product) {
    return (
      <Container className="py-32 text-center">
        <h1 className="font-display text-3xl">Product not found</h1>
        <Button to="/products" variant="outline" size="md" className="mt-6">Back to shop</Button>
      </Container>
    );
  }

  const images = product.images?.length ? product.images : [{ url: product.primaryImage, alt: product.name }];

  const handleAdd = () => {
    if (!ready) return;
    addItem(lineItem);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWhatsApp = () => {
    if (!ready) return;
    addItem(lineItem); // also persist so cart stays in sync
    const msg = buildProductMessage({ name: product.name, size, color, quantity: qty, price: product.price });
    window.open(whatsappLink(settings?.whatsappNumber, msg), '_blank', 'noopener');
  };

  return (
    <>
      <Seo title={product.name} description={product.description} image={product.primaryImage} type="product" />

      <Container className="py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-wide text-taupe">
          <Link to="/products" className="hover:text-charcoal">Shop</Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            {images.length > 1 && (
              <div className="flex gap-3 md:flex-col">
                {images.map((img, i) => (
                  <button
                    key={img.id || i}
                    onClick={() => setActiveImg(i)}
                    className={`w-16 flex-none border transition-colors md:w-20 ${
                      activeImg === i ? 'border-charcoal' : 'border-sand hover:border-taupe'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <ImageFrame src={img.url} alt={img.alt} ratio="4 / 5" />
                  </button>
                ))}
              </div>
            )}
            <div className="flex-1">
              <ImageFrame
                src={images[activeImg]?.url}
                alt={images[activeImg]?.alt || product.name}
                ratio="4 / 5"
                eager
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Info */}
          <div className="lg:pt-4">
            <p className="text-[11px] uppercase tracking-eyebrow text-bronze">{product.category}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-xl text-charcoal">{formatPrice(product.price)}</p>

            <div className="mt-3 flex items-center gap-2 text-[12px] uppercase tracking-wide">
              <span className={`inline-block h-1.5 w-1.5 rounded-full ${soldOut ? 'bg-taupe' : 'bg-bronze'}`} />
              <span className="text-taupe">{soldOut ? 'Out of stock' : 'In stock'}</span>
            </div>

            <p className="mt-7 max-w-prose text-taupe">{product.description}</p>

            {/* Size */}
            {needsSize && (
              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-eyebrow text-charcoal">Size</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-12 border px-4 py-2.5 text-sm transition-colors ${
                        size === s ? 'border-charcoal bg-charcoal text-soft-white' : 'border-sand hover:border-charcoal'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color */}
            {needsColor && (
              <div className="mt-7">
                <span className="mb-3 block text-[11px] uppercase tracking-eyebrow text-charcoal">
                  Color{color ? `: ${color}` : ''}
                </span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`border px-4 py-2.5 text-sm transition-colors ${
                        color === c ? 'border-charcoal bg-charcoal text-soft-white' : 'border-sand hover:border-charcoal'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-7">
              <span className="mb-3 block text-[11px] uppercase tracking-eyebrow text-charcoal">Quantity</span>
              <div className="inline-flex items-center border border-sand">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-charcoal hover:text-bronze" aria-label="Decrease quantity">
                  <IconMinus width={16} height={16} />
                </button>
                <span className="w-12 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(999, q + 1))} className="p-3 text-charcoal hover:text-bronze" aria-label="Increase quantity">
                  <IconPlus width={16} height={16} />
                </button>
              </div>
            </div>

            {/* Actions (desktop / non-sticky) */}
            <div className="mt-9 hidden gap-3 md:flex">
              <Button onClick={handleAdd} variant="dark" size="lg" disabled={!ready} className="flex-1">
                {added ? (<><IconCheck width={16} height={16} /> Added</>) : 'Add to Cart'}
              </Button>
              <Button onClick={handleWhatsApp} variant="primary" size="lg" disabled={!ready} className="flex-1">
                <IconWhatsApp width={16} height={16} /> Order on WhatsApp
              </Button>
            </div>

            {!ready && !soldOut && (
              <p className="mt-3 hidden text-[12px] text-taupe md:block">
                Select {needsSize && !size ? 'a size' : ''}{needsSize && !size && needsColor && !color ? ' and ' : ''}{needsColor && !color ? 'a color' : ''} to continue.
              </p>
            )}

            <Link to="/cart" className="mt-6 hidden items-center gap-2 text-[12px] uppercase tracking-wide text-taupe hover:text-charcoal md:inline-flex">
              View cart <IconArrowRight width={14} height={14} />
            </Link>
          </div>
        </div>
      </Container>

      {/* Sticky mobile action bar */}
      <div className="sticky bottom-0 z-30 border-t border-sand bg-ivory/95 backdrop-blur-md p-3 md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex-none">
            <p className="font-display text-lg leading-none">{formatPrice(product.price * qty)}</p>
            <p className="text-[10px] uppercase tracking-wide text-taupe">{qty} × item</p>
          </div>
          <Button onClick={handleAdd} variant="dark" size="md" disabled={!ready} className="flex-1">
            {added ? 'Added' : 'Add'}
          </Button>
          <Button onClick={handleWhatsApp} variant="primary" size="md" disabled={!ready} className="flex-1">
            <IconWhatsApp width={15} height={15} /> Order
          </Button>
        </div>
      </div>
    </>
  );
}
