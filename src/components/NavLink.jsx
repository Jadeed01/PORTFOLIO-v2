import { useState } from 'react';
import { MdClose } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
];

const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/Jadeed01', icon: FaGithub },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/badmus-habeebullah-29860930b', icon: FaLinkedin },
  { label: 'X', url: 'https://x.com/jadeed04', icon: FaTwitter },
  { label: 'Instagram', url: 'https://instagram.com/jadeed_012', icon: FaInstagram },
];

const BTN = 'min-h-[48px] px-6 rounded-lg border border-accent bg-accent text-bg font-bold text-[15px] flex items-center gap-2';

export default function NavLink() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav id="nav" className="fixed top-0 left-0 z-50 w-full bg-bg/80 backdrop-blur-md border-b border-border" aria-label="Main navigation">
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#"
              className="font-black text-[22px] text-text"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('hero');
              }}
            >
              Habeebullah
            </a>

            <div className="hidden md:flex items-center gap-[26px]">
              {LINKS.map(({ label, id }) => (
                <a
                  key={label}
                  href={`#${id}`}
                  className="text-[15px] text-muted hover:text-text transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(id);
                  }}
                >
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                className={BTN}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
              >
                Contact
              </a>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                className="p-2 rounded-lg border border-input text-text hover:bg-bg/50"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? (
                  <MdClose size={22} stroke={1.5} />
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu — never rendered on desktop */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden absolute top-16 left-0 w-full border-b border-border bg-bg/90 backdrop-blur-md"
            >
              <div className="container py-6">
                <div className="grid grid-cols-2 gap-3">
                  {LINKS.map(({ label, id }) => (
                    <button
                      key={label}
                      className="min-h-[44px] rounded-lg border border-input px-3 text-left text-[14px] text-muted hover:text-text hover:border-accent transition-colors"
                      onClick={() => scrollTo(id)}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    className="col-span-2 min-h-[48px] rounded-lg border border-accent bg-accent text-bg font-bold text-[15px]"
                    onClick={() => scrollTo('contact')}
                  >
                    Contact
                  </button>
                </div>
                <div className="pt-6 border-t border-border">
                  <p className="mb-3 text-xs text-muted uppercase tracking-wider">Follow</p>
                  <div className="flex gap-3">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] min-w-[44px] rounded-lg border border-input flex items-center justify-center text-muted hover:text-text hover:border-accent transition-colors"
                      >
                        <s.icon size={18} stroke={1.5} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
