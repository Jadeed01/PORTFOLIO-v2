import { useState } from 'react';
import { MdClose } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/Jadeed01', icon: FaGithub },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/badmus-habeebullah-29860930b', icon: FaLinkedin },
  { label: 'X', url: 'https://x.com/jadeed04', icon: FaTwitter },
  { label: 'Instagram', url: 'https://instagram.com/jadeed_012', icon: FaInstagram },
];

const DESKTOP_LINKS = ['Home', 'About', 'Services', 'Portfolio'];

export default function NavLink() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="nav"
        className="fixed top-0 left-0 z-50 w-full bg-bg/95 backdrop-blur border-b border-border"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#"
              className="font-bold text-[22px] text-text"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('hero');
              }}
            >
              Habeebullah
            </a>

            <div className="hidden md:flex items-center gap-8">
              {DESKTOP_LINKS.map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  className="text-sm text-muted hover:text-text transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(label.toLowerCase());
                  }}
                >
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                className="min-h-[48px] px-4 rounded-lg border border-accent bg-accent text-bg font-bold text-sm"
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
                {open ? <MdClose size={22} stroke={1.5} /> : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          className={`transition-all duration-300 ease-in-out absolute top-16 left-0 w-full border-b border-border ${
            open ? 'bg-bg pb-6' : 'hidden'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {DESKTOP_LINKS.map((label) => (
                <button
                  key={label}
                  className="min-h-[48px] rounded-lg border border-input px-3 text-left text-sm text-muted hover:text-text hover:border-accent transition-colors"
                  onClick={() => scrollTo(label.toLowerCase())}
                >
                  {label}
                </button>
              ))}
              <button
                className="min-h-[48px] rounded-lg border border-accent bg-accent text-bg font-bold text-sm"
                onClick={() => scrollTo('contact')}
              >
                Contact
              </button>
              <button
                className="col-span-2 min-h-[48px] rounded-lg border border-input px-3 text-left text-sm text-muted hover:text-text hover:border-accent transition-colors"
                onClick={() => scrollTo('about')}
              >
                About
              </button>
              <button
                className="col-span-2 min-h-[48px] rounded-lg border border-input px-3 text-left text-sm text-muted hover:text-text hover:border-accent transition-colors"
                onClick={() => scrollTo('services')}
              >
                Services
              </button>
              <button
                className="col-span-2 min-h-[48px] rounded-lg border border-input px-3 text-left text-sm text-muted hover:text-text hover:border-accent transition-colors"
                onClick={() => scrollTo('portfolio')}
              >
                Portfolio
              </button>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="mb-2 text-xs text-muted uppercase tracking-wider">Follow</p>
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
        </div>
      </nav>
    </>
  );
}
