import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV } from './navData.js';
import { IconClose, IconChevronDown } from '../common/icons.jsx';

const panel = {
  hidden: { x: '-100%' },
  show: { x: 0, transition: { type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.45 } },
  exit: { x: '-100%', transition: { type: 'tween', ease: [0.7, 0, 0.84, 0], duration: 0.3 } },
};

export default function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);

  // Lock body scroll while open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden"
          initial="hidden"
          animate="show"
          exit="exit"
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.nav
            variants={panel}
            className="absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-ivory"
          >
            <div className="flex h-16 items-center justify-between border-b border-sand px-6">
              <span className="font-display text-xl tracking-[0.18em]">SHONA</span>
              <button type="button" onClick={onClose} className="p-2" aria-label="Close menu">
                <IconClose />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="space-y-1">
                {NAV.map((item) => (
                  <li key={item.label} className="border-b border-sand/60">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded(expanded === item.label ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-4 text-left font-display text-2xl text-charcoal"
                        >
                          {item.label}
                          <IconChevronDown
                            className={`transition-transform duration-300 ${
                              expanded === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded === item.label && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              {item.children.map((c) => (
                                <li key={c.to}>
                                  <Link
                                    to={c.to}
                                    onClick={onClose}
                                    className="block py-2.5 pl-1 text-sm uppercase tracking-wide text-taupe"
                                  >
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                              <li className="pb-3" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="block py-4 font-display text-2xl text-charcoal"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
                <li className="border-b border-sand/60">
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="block py-4 font-display text-2xl text-charcoal"
                  >
                    Cart
                  </Link>
                </li>
              </ul>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
