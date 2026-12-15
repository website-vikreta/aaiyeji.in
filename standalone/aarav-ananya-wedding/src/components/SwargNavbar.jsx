import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

const links = [
  { label: 'Couple', href: '#couple' },
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'Venue', href: '#venue' },
  { label: 'RSVP', href: '#rsvp' },
];

export default function SwargNavbar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-2xl"
          >
            <div className="rounded-full bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C69C4D]/40 shadow-[0_8px_30px_rgba(59,47,47,0.08)] px-5 py-2.5 flex items-center justify-between">
              <a
                href="#gates-of-heaven"
                className="font-royal text-sm sm:text-base tracking-[0.18em] text-[#214E3D] font-semibold"
              >
                {weddingConfig.gates.coupleDisplay}
              </a>

              <nav className="hidden md:flex items-center gap-6">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xs uppercase tracking-[0.16em] text-[#3B2F2F]/85 hover:text-[#9C7832] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => setOpen((p) => !p)}
                aria-label="Toggle menu"
                className="md:hidden p-1.5 text-[#214E3D]"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {open && (
              <div className="mt-2 rounded-2xl bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C69C4D]/35 p-4 shadow-xl md:hidden flex flex-col gap-2.5 text-center">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-xs uppercase tracking-[0.2em] py-1.5 text-[#3B2F2F] hover:text-[#9C7832]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
