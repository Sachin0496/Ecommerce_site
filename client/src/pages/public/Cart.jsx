import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Button from '../../components/common/Button.jsx';
import ImageFrame from '../../components/common/ImageFrame.jsx';
import { IconMinus, IconPlus, IconClose, IconWhatsApp } from '../../components/common/icons.jsx';
import { useCart } from '../../store/cart.js';
import { useSettings } from '../../services/queries.js';
import { formatPrice } from '../../utils/format.js';
import { whatsappLink, buildOrderMessage } from '../../utils/whatsapp.js';
import { createOrder } from '../../services/api.js';

export default function Cart() {
  const items = useCart((s) => s.items);
  const updateQuantity = useCart((s) => s.updateQuantity);
  const removeItem = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);
  const { data: settings } = useSettings();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const totalAmount = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const canCheckout = items.length > 0 && name.trim() && phone.trim().length >= 5;

  const handleCheckout = async () => {
    if (!canCheckout || submitting) return;
    setSubmitting(true);
    setError('');

    const payload = {
      customerName: name.trim(),
      customerPhone: phone.trim(),
      items: items.map((i) => ({
        productId: i.productId ?? null,
        productName: i.name,
        selectedSize: i.size || '',
        selectedColor: i.color || '',
        quantity: i.quantity,
        price: i.price,
      })),
    };

    // Log the order (best-effort) then open WhatsApp regardless.
    try {
      await createOrder(payload);
    } catch (e) {
      console.warn('Order logging failed, continuing to WhatsApp:', e);
    }

    const msg = buildOrderMessage({
      customerName: name.trim(),
      customerPhone: phone.trim(),
      items: items.map((i) => ({ name: i.name, size: i.size, color: i.color, quantity: i.quantity, price: i.price })),
    });
    window.open(whatsappLink(settings?.whatsappNumber, msg), '_blank', 'noopener');
    setSubmitting(false);
  };

  if (items.length === 0) {
    return (
      <>
        <Seo title="Cart" />
        <Container className="py-28 text-center md:py-36">
          <h1 className="font-display text-4xl">Your cart is empty</h1>
          <p className="mx-auto mt-4 max-w-sm text-taupe">
            Browse the collection and add pieces you love. Checkout happens on WhatsApp — no account needed.
          </p>
          <Button to="/products" variant="dark" size="lg" className="mt-8">Shop the Collection</Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <Seo title="Cart" />
      <section className="border-b border-sand bg-soft-white py-12 md:py-16">
        <Container>
          <h1 className="text-display-sm md:text-display-md">Cart</h1>
          <p className="mt-3 text-[12px] uppercase tracking-wide text-taupe">
            {totalQty} {totalQty === 1 ? 'item' : 'items'}
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Items */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-sand border-y border-sand">
              {items.map((item) => (
                <li key={item.key} className="flex gap-5 py-6">
                  <Link to={item.slug ? `/products/${item.slug}` : '/products'} className="w-24 flex-none md:w-28">
                    <ImageFrame src={item.image} alt={item.name} ratio="4 / 5" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl leading-snug">{item.name}</h3>
                        <p className="mt-1 text-[12px] uppercase tracking-wide text-taupe">
                          {[item.size, item.color].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                      <button onClick={() => removeItem(item.key)} className="p-1 text-taupe hover:text-charcoal" aria-label="Remove item">
                        <IconClose width={18} height={18} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-4">
                      <div className="inline-flex items-center border border-sand">
                        <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="p-2.5 hover:text-bronze" aria-label="Decrease">
                          <IconMinus width={14} height={14} />
                        </button>
                        <span className="w-9 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="p-2.5 hover:text-bronze" aria-label="Increase">
                          <IconPlus width={14} height={14} />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-charcoal">{formatPrice(item.price * item.quantity)}</p>
                        <p className="text-[11px] text-taupe">{formatPrice(item.price)} each</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <button onClick={clear} className="mt-5 text-[12px] uppercase tracking-wide text-taupe hover:text-charcoal">
              Clear cart
            </button>
          </div>

          {/* Summary + checkout */}
          <div className="lg:col-span-5">
            <div className="border border-sand bg-soft-white p-8 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl">Order Summary</h2>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-taupe">Total items</dt><dd>{items.length}</dd></div>
                <div className="flex justify-between"><dt className="text-taupe">Total quantity</dt><dd>{totalQty}</dd></div>
                <div className="flex justify-between border-t border-sand pt-3 text-base"><dt>Total amount</dt><dd className="text-bronze">{formatPrice(totalAmount)}</dd></div>
              </dl>

              <div className="mt-7 space-y-4">
                <Field label="Your name" value={name} onChange={setName} placeholder="Full name" />
                <Field label="Phone number" value={phone} onChange={setPhone} placeholder="WhatsApp / phone" type="tel" />
              </div>

              {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

              <Button onClick={handleCheckout} variant="primary" size="lg" full disabled={!canCheckout || submitting} className="mt-6">
                <IconWhatsApp width={16} height={16} />
                {submitting ? 'Opening WhatsApp…' : 'Checkout on WhatsApp'}
              </Button>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-taupe">
                Your order details will open in WhatsApp to confirm with us. No online payment — no account required.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-eyebrow text-charcoal">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-sand bg-ivory px-4 py-3 text-sm placeholder:text-taupe focus:border-charcoal focus:outline-none"
      />
    </label>
  );
}
