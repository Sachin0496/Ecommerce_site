import { useEffect, useState, lazy, Suspense } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV } from './navData.js';
import { useCart } from '../../store/cart.js';
import { IconBag, IconMenu, IconChevronDown } from '../common/icons.jsx';

// Lazy-loaded so framer-motion stays out of the initial bundle — it only
// downloads the first time a visitor opens the mobile menu.
const MobileMenu = lazy(() => import('./MobileMenu.jsx'));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Only mount the lazy menu after the first open so its chunk isn't fetched
  // until needed (most desktop visits never load it).
  const [menuMounted, setMenuMounted] = useState(false);
  const location = useLocation();

  const openMenu = () => {
    setMenuMounted(true);
    setMenuOpen(true);
  };
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-ivory/90 backdrop-blur-md border-b border-sand'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={openMenu}
          className="-ml-2 p-2 lg:hidden"
          aria-label="Open menu"
        >
          <IconMenu />
        </button>

        {/* Brand */}
        <Link
          to="/"
          className="flex flex-col items-center leading-none lg:items-start"
          aria-label="SHONA GARMENTS home"
        >
          <span className="font-display text-xl tracking-[0.18em] text-charcoal md:text-2xl">
            SHONA
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-taupe">
            Garments
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <div key={item.label} className="group relative">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 py-2 text-[12px] font-medium uppercase tracking-wide transition-colors ${
                    isActive ? 'text-bronze' : 'text-charcoal hover:text-bronze'
                  }`
                }
              >
                {item.label}
                {item.children && <IconChevronDown width={14} height={14} />}
              </NavLink>

              {item.children && (
                <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="border border-sand bg-soft-white p-2 shadow-[0_18px_40px_-24px_rgba(37,37,37,0.35)]">
                    {item.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block px-4 py-2.5 text-[12px] uppercase tracking-wide text-taupe transition-colors hover:bg-beige hover:text-charcoal"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative -mr-2 p-2 text-charcoal transition-colors hover:text-bronze"
          aria-label={`Cart, ${count} items`}
        >
          <IconBag />
          {count > 0 && (
            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[10px] font-medium text-soft-white">
              {count}
            </span>
          )}
        </Link>
      </div>

      {menuMounted && (
        <Suspense fallback={null}>
          <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}
