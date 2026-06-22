import { Link } from 'react-router-dom';
import { useSettings } from '../../services/queries.js';
import { whatsappLink } from '../../utils/whatsapp.js';

export default function Footer() {
  const { data: s } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-sand bg-soft-white">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <span className="font-display text-3xl tracking-[0.14em]">SHONA</span>
            <span className="mb-4 block text-[10px] uppercase tracking-[0.4em] text-taupe">
              Garments
            </span>
            <p className="max-w-sm text-sm text-taupe">
              Premium night wear and casual wear for men and women — crafted for
              comfort, finished with care.
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="eyebrow mb-5 font-sans">Explore</h3>
            <ul className="space-y-3 text-sm text-taupe">
              <li><Link to="/products" className="hover:text-charcoal">All Products</Link></li>
              <li><Link to="/products/men" className="hover:text-charcoal">Men's Collection</Link></li>
              <li><Link to="/products/women" className="hover:text-charcoal">Women's Collection</Link></li>
              <li><Link to="/combos" className="hover:text-charcoal">Combo Offers</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="eyebrow mb-5 font-sans">Company</h3>
            <ul className="space-y-3 text-sm text-taupe">
              <li><Link to="/about" className="hover:text-charcoal">About</Link></li>
              <li><Link to="/quality" className="hover:text-charcoal">Quality</Link></li>
              <li><Link to="/bulk-orders" className="hover:text-charcoal">Bulk Orders</Link></li>
              <li><Link to="/contact" className="hover:text-charcoal">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="eyebrow mb-5 font-sans">Get in touch</h3>
            <ul className="space-y-3 text-sm text-taupe">
              {s?.phoneNumber && (
                <li><a href={`tel:${s.phoneNumber}`} className="hover:text-charcoal">{s.phoneNumber}</a></li>
              )}
              {s?.email && (
                <li><a href={`mailto:${s.email}`} className="hover:text-charcoal">{s.email}</a></li>
              )}
              {s?.whatsappNumber && (
                <li>
                  <a
                    href={whatsappLink(s.whatsappNumber, 'Hello SHONA GARMENTS')}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-charcoal"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-sand pt-6 text-[11px] uppercase tracking-wide text-taupe md:flex-row md:items-center">
          <span>© {year} SHONA GARMENTS. All rights reserved.</span>
          <span>Order on WhatsApp · No account needed</span>
        </div>
      </div>
    </footer>
  );
}
