import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { projects } from './data/projects';
import NavLink from './components/NavLink.jsx';
import Placeholder from './components/Placeholder.jsx';
import photo from './assets/my-picture.jpg';

const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/Jadeed01', icon: FaGithub },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/badmus-habeebullah-29860930b', icon: FaLinkedin },
  { label: 'X', url: 'https://x.com/jadeed04', icon: FaTwitter },
  { label: 'Instagram', url: 'https://instagram.com/jadeed_012', icon: FaInstagram },
];

const BTN_PRIMARY =
  'min-h-[48px] px-6 rounded-lg border border-accent bg-accent text-bg font-bold text-[15px] flex items-center justify-center gap-2 uppercase tracking-wider';
const BTN_OUTLINE =
  'min-h-[48px] px-6 rounded-lg border border-text bg-transparent text-text font-bold text-[15px] flex items-center justify-center gap-2 uppercase tracking-wider';
const CARD = 'bg-card border border-border rounded-[16px] overflow-hidden flex flex-col h-full';
const INPUT =
  'min-h-[48px] w-full rounded-lg border border-input bg-card px-3 text-text placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors';

const stats = [
  { value: 6, label: 'Projects' },
  { value: 7, label: 'Core technologies' },
  { value: 2024, label: 'Started coding', static: true },
];

const services = [
  { title: 'Frontend', body: 'Responsive interfaces for every screen.', tech: 'React · Tailwind CSS' },
  { title: 'Backend', body: 'APIs, login, databases and payments.', tech: 'Django · PostgreSQL' },
  { title: 'Deployment', body: 'From your laptop to a live link.', tech: 'Vercel · Render' },
];

const experience = [
  { title: 'Freelance', body: 'Virtual assistance, customer service, community and social media management.' },
  { title: 'Private tutoring', body: 'Teaching as a freelance tutor.' },
  { title: 'Education', body: 'NCE completed. Currently on a degree programme.' },
];

export default function App() {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.name.trim()) return setFormError('Name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return setFormError('Enter a valid email');
    if (!formData.message.trim()) return setFormError('Message is required');

    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      const url = `mailto:habeebullahbadmus@gmail.com?subject=Portfolio contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
      window.location.href = url;
      return;
    }

    setStatus('sending');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: key,
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }),
    })
      .then((res) => {
        if (res.ok) setStatus('success');
        else throw new Error('Failed to send');
      })
      .catch(() => setStatus('error'))
      .finally(() => setTimeout(() => setStatus('idle'), 5000));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: reduced ? 0 : 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.6 },
    },
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-bg text-text min-h-screen selection:bg-accent selection:text-bg">
      <NavLink />

      <main className="container pt-[64px] pb-[96px]">
        {/* Hero */}
        <section id="hero" className="space-y-[96px] md:space-y-[128px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8 } }}
            className="grid gap-[64px] md:gap-[96px] items-center bg-[radial-gradient(circle_at_50%_40%,#10452f,#050706_65%)] grid-cols-1 md:grid-cols-3 relative overflow-hidden"
          >
            {/* Soft green glow behind photo */}
            <motion.div
              className="absolute -top-[1/3] -left-[1/4] w-[60%] h-[1/2] bg-accent/10 blur-[100px] rounded-full pointer-events-none"
              animate={reduced ? {} : { scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Stats — compact */}
            <div className="space-y-[20px] md:space-y-[24px] order-3 md:order-1">
              {stats.map((s) => (
                <div key={s.label} className="border-b border-border pb-[14px] last:border-0">
                  <CountUp value={s.value} static={s.static} />
                  <div className="text-[14px] text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: reduced ? 0 : 0.8 } }}
              className="order-2 md:order-2"
            >
              <img
                src={photo}
                alt="Habeebullah Badmus"
                className="w-full max-w-[400px] aspect-[4/5] object-cover rounded-[200px_200px_16px_16px] mx-auto shadow-[0_0_40px_rgba(52,211,153,0.15)]"
              />
            </motion.div>

            {/* Intro */}
            <div className="order-1 md:order-3 space-y-[24px] md:space-y-[32px]">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8 } }}
                className="text-[36px] md:text-[56px] font-black leading-[1.1] text-text"
              >
                Hi, I’m Habeeb
              </motion.h1>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8, delay: 0.1 } }}
                className="block text-[22px] text-accent font-medium"
              >
                Full-Stack Developer
              </motion.span>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8, delay: 0.2 } }}
                className="text-[17px] text-muted leading-[1.7] max-w-[480px]"
              >
                I build web apps with React and Django, from the interface to the API.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8, delay: 0.3 } }}
                className="mt-4 flex flex-col sm:flex-row gap-[12px]"
              >
                <button type="button" className={BTN_PRIMARY} onClick={() => handleScrollTo('contact')}>
                  Let’s talk
                </button>
                <a href="/cv.pdf" download className={BTN_OUTLINE}>Download CV</a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.8, delay: 0.4 } }}
                className="mt-6 flex flex-wrap gap-1 text-[16px] text-muted"
              >
                {SOCIALS.map((s, i) => (
                  <span key={s.label} className={i > 0 ? 'mx-1' : ''}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent transition-colors underline-offset-2 hover:underline"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="space-y-[32px] md:space-y-[40px]">
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text">About me</h2>
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <p className="text-[17px] text-muted leading-[1.8]">
              I’m Badmus Habeebullah, a certified full-stack developer based in Ibadan, Nigeria. I trained formally and build with Python and JavaScript.
            </p>
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-wrap gap-[10px]"
          >
            {['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'Django', 'Tailwind CSS'].map((t) => (
              <span
                key={t}
                className="rounded-full border border-input px-4 py-2 text-[14px] text-muted hover:border-accent hover:text-text transition-colors"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </section>

        {/* Services */}
        <section id="services" className="space-y-[32px] md:space-y-[40px]">
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text">What I’m offering</h2>
          </motion.div>
          <div className="grid gap-[24px] md:gap-[32px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {services.map((s) => (
              <motion.article
                key={s.title}
                whileInView={{ y: [24, 0], opacity: [0, 1], transition: { duration: 0.6 } }}
                initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true, margin: '-100px' }}
                whileHover={reduced ? {} : { y: -6 }}
                className={`${CARD} p-[22px] flex flex-col`}
              >
                <h3 className="text-[20px] font-medium">{s.title}</h3>
                <p className="mt-2 text-[17px] text-muted leading-[1.6]">{s.body}</p>
                <span className="mt-auto text-[14px] text-accent">{s.tech}</span>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="space-y-[32px] md:space-y-[40px]">
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text">My portfolio</h2>
          </motion.div>
          <div className="grid gap-[24px] md:gap-[32px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {projects.map((p) => (
              <motion.article
                key={p.id}
                whileInView={{ y: [24, 0], opacity: [0, 1], transition: { duration: 0.6 } }}
                initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true, margin: '-100px' }}
                whileHover={reduced ? {} : { y: -8 }}
                className={`${CARD} group`}
              >
                <div className="aspect-[16/10] bg-picture shrink-0 relative overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`${p.name} cover`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <Placeholder label={`${p.name} screenshot`} className="aspect-[16/10] shrink-0" />
                  )}
                </div>
                <div className="p-[22px] flex flex-col h-full">
                  <h3 className="text-[20px] font-medium text-text group-hover:text-accent transition-colors">{p.name}</h3>
                  <p className="mt-2 text-[15px] text-muted leading-[1.6]">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-[10px]">
                    {p.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-input px-3 py-1 text-[12px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-[22px] flex flex-wrap gap-[12px]">
                    {p.link && (
                      <a
                        href={p.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-4 rounded-lg border border-input bg-card px-3 text-[14px] text-text hover:border-accent hover:text-accent transition-colors"
                      >
                        {p.link.label}
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-4 rounded-lg border border-input bg-card px-3 text-[14px] text-text hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="space-y-[32px] md:space-y-[40px]">
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text">Experience and education</h2>
          </motion.div>
          <div className="grid gap-[24px] md:gap-[32px] grid-cols-1 md:grid-cols-3">
            {experience.map((e) => (
              <motion.article
                key={e.title}
                whileInView={{ y: [24, 0], opacity: [0, 1], transition: { duration: 0.6 } }}
                initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true, margin: '-100px' }}
                className={`${CARD} p-[22px]`}
              >
                <h3 className="text-[20px] font-medium">{e.title}</h3>
                <p className="mt-2 text-[17px] text-muted leading-[1.6]">{e.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-[40px] md:space-y-[56px]">
          <motion.div
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 30 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-[32px] md:text-[42px] font-medium tracking-tight text-text text-center">Let’s talk</h2>
          </motion.div>
          <motion.div
            whileInView={{ y: [24, 0], opacity: [0, 1], transition: { duration: 0.6 } }}
            initial={{ opacity: 0, y: 24 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid gap-[24px] md:gap-[40px] grid-cols-1 lg:grid-cols-2"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">
              <div className="flex flex-col gap-3">
                <label className="flex flex-col gap-2 text-[15px] font-medium text-text">
                  Name
                  <input
                    name="name"
                    required
                    aria-required="true"
                    className={INPUT}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </label>
                <label className="flex flex-col gap-2 text-[15px] font-medium text-text">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    className={INPUT}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </label>
                <label className="flex flex-col gap-2 text-[15px] font-medium text-text">
                  Message
                  <textarea
                    name="message"
                    required
                    aria-required="true"
                    className={`${INPUT} min-h-[140px] resize-y`}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </label>
                {status === 'sending' ? (
                  <button type="button" disabled className={`${BTN_PRIMARY} opacity-70 cursor-not-allowed`}>
                    Sending…
                  </button>
                ) : (
                  <button type="submit" className={BTN_PRIMARY}>
                    Send message
                  </button>
                )}
              </div>
            </form>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-input bg-card flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p className="text-[16px] font-medium text-text">habeebullahbadmus@gmail.com</p>
                  <p className="text-[15px] text-muted">Send me a message any time.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg border border-input bg-card flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[16px] font-medium text-text">Follow &amp; connect</p>
                  <p className="text-[15px] text-muted">GitHub · LinkedIn · X · Instagram</p>
                </div>
              </div>
            </div>
          </motion.div>

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-red-400 text-center"
            >
              {formError || 'Message could not be sent. Try again.'}
            </motion.div>
          )}
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-accent text-center"
            >
              Message sent! I’ll get back to you.
            </motion.div>
          )}
        </section>
      </main>

      <footer className="border-t border-border py-[40px]">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[14px] text-muted">© 2026 Badmus Habeebullah. Built with React, Vite and Tailwind CSS.</p>
          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-input flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
              >
                <s.icon size={16} stroke={1.5} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function CountUp({ value, static: isStatic }) {
  const [display, setDisplay] = useState(isStatic ? value : 0);

  useEffect(() => {
    if (isStatic) return;
    let t = 0;
    const timer = setInterval(() => {
      t += 1;
      setDisplay(Math.min(t, value));
      if (t >= value) clearInterval(timer);
    }, 120);
    return () => clearInterval(timer);
  }, [value, isStatic]);

  return <div className="text-[28px] md:text-[40px] font-black text-text">{display}</div>;
}
