import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from './data/projects';
import NavLink from './components/NavLink.jsx';
import Placeholder from './components/Placeholder.jsx';
import SectionTitle from './components/SectionTitle.jsx';
import photo from './assets/my-picture.jpg';

const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/Jadeed01' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/badmus-habeebullah-29860930b' },
  { label: 'X', url: 'https://x.com/jadeed04' },
  { label: 'Instagram', url: 'https://instagram.com/jadeed_012' },
];

const ACCENT_BTN = 'min-h-[48px] px-4 rounded-lg border border-accent bg-accent text-bg font-bold text-[15px] uppercase tracking-wider';
const OUTLINE_BTN = 'min-h-[48px] px-4 rounded-lg border border-text bg-transparent text-text font-bold text-[15px] uppercase tracking-wider';
const CARD = 'bg-card border border-border rounded-[16px] p-[22px]';
const INPUT = 'min-h-[48px] w-full rounded-lg border border-input bg-card px-3 text-text placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors';

const stats = [
  { value: 6, label: 'Projects', suffix: '' },
  { value: 7, label: 'Core technologies', suffix: '' },
  { value: 2024, label: 'Started coding', suffix: '', static: true },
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

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: reduced ? 0 : 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.5 },
    },
  };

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
      setStatus('success');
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

  return (
    <div className="bg-bg text-text min-h-screen selection:bg-accent selection:text-bg">
      <NavLink />

      <main className="pt-7 pb-12 px-5 md:px-10">
        {/* Hero */}
        <motion.section
          id="hero"
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative space-y-[64px] md:space-y-[88px] overflow-hidden"
        >
          {/* Slow soft green glow behind photo */}
          <motion.div
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[50%] bg-accent/10 blur-[90px] rounded-full pointer-events-none"
            animate={reduced ? {} : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="grid gap-[64px] md:gap-[32px] items-center relative bg-[radial-gradient(circle_at_50%_40%,#10452f,#050706_65%)] grid-cols-1 md:grid-cols-3">
            <div className="order-3 md:order-1 space-y-[14px]">
              {stats.map((s) => (
                <div key={s.label} className="border-b border-border pb-[14px] last:border-0">
                  <CountUp value={s.value} static={s.static} />
                  <div className="text-[14px] text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="show"
              className="order-2 md:order-2"
            >
              <img
                src={photo}
                alt="Habeebullah Badmus"
                className="w-full max-w-[400px] aspect-[4/5] object-cover rounded-[200px_200px_16px_16px] mx-auto"
              />
            </motion.div>

            <div className="order-1 md:order-3 space-y-[18px]">
              <motion.h1
                variants={itemVariants}
                initial="hidden"
                animate="show"
                className="text-[60px] font-black leading-[1.1] mb-2"
              >
                Hi, I’m Habeeb
              </motion.h1>
              <motion.span
                variants={itemVariants}
                initial="hidden"
                animate="show"
                className="block text-[22px] text-accent font-medium mb-4"
              >
                Full-Stack Developer
              </motion.span>
              <motion.p
                variants={itemVariants}
                initial="hidden"
                animate="show"
                className="mb-6 text-[17px] text-muted leading-[1.6] max-w-[460px]"
              >
                I build web apps with React and Django, from the interface to the API.
              </motion.p>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="show"
                className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-12"
                whileHover={reduced ? {} : { y: -2 }}
              >
                <button
                  type="button"
                  className={ACCENT_BTN}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Let’s talk
                </button>
                <a href="/cv.pdf" download className={OUTLINE_BTN}>Download CV</a>
              </motion.div>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="show"
                className="mt-5 flex flex-wrap gap-1 text-[16px] text-muted"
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
          </div>
        </motion.section>

        {/* About */}
        <section id="about" className="space-y-[24px] md:space-y-[24px]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <SectionTitle>About me</SectionTitle>
          </motion.div>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <p className="text-[17px] text-muted leading-[1.7]">
              I’m Badmus Habeebullah, a certified full-stack developer based in Ibadan, Nigeria. I trained formally and build with Python and JavaScript.
            </p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2.5"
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
        <section id="services" className="space-y-[24px] md:space-y-[24px]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <SectionTitle>What I’m offering</SectionTitle>
          </motion.div>
          <div className="grid gap-6 md:gap-[24px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {services.map((s) => (
              <motion.article
                key={s.title}
                variants={itemVariants}
                initial="hidden"
                animate="show"
                whileInView={{ once: true }}
                viewport={{ once: true }}
                whileHover={reduced ? {} : { y: -4 }}
                className={`${CARD} flex flex-col`}
              >
                <h3 className="text-[20px] font-medium">{s.title}</h3>
                <p className="mt-1 text-[17px] text-muted leading-[1.5]">{s.body}</p>
                <span className="mt-2 text-[14px] text-accent">{s.tech}</span>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="space-y-[24px] md:space-y-[24px]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <SectionTitle>My portfolio</SectionTitle>
          </motion.div>
          <div className="grid gap-4 md:gap-[24px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {projects.map((p) => (
              <motion.article
                key={p.id}
                variants={itemVariants}
                initial="hidden"
                animate="show"
                whileInView={{ once: true }}
                viewport={{ once: true }}
                whileHover={reduced ? {} : { y: -4 }}
                className={`${CARD} overflow-hidden flex flex-col`}
              >
                <Placeholder label={`${p.name} screenshot`} className="aspect-[16/10] shrink-0" />
                <div className="p-[18px] flex flex-col gap-2">
                  <h3 className="text-[20px] font-medium">{p.name}</h3>
                  <p className="text-[15px] text-muted">{p.description}</p>
                  <span className="text-[14px] text-accent">
                    {p.tech.join(' · ')}
                    {p.link && (
                      <>
                        {' · '}
                        <a
                          href={p.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text underline-offset-2 hover:underline"
                        >
                          {p.link.label}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="space-y-[24px] md:space-y-[24px]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <SectionTitle>Experience and education</SectionTitle>
          </motion.div>
          <div className="grid gap-4 md:gap-[24px] grid-cols-1 md:grid-cols-3">
            {experience.map((e) => (
              <motion.article
                key={e.title}
                variants={itemVariants}
                initial="hidden"
                animate="show"
                whileInView={{ once: true }}
                viewport={{ once: true }}
                className={CARD}
              >
                <h3 className="text-[20px] font-medium">{e.title}</h3>
                <p className="mt-1 text-[17px] text-muted leading-[1.5]">{e.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="space-y-[24px] md:space-y-[24px]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
          >
            <SectionTitle>Let’s talk</SectionTitle>
          </motion.div>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            whileInView={{ once: true }}
            viewport={{ once: true }}
            className="grid gap-4 md:gap-[24px] grid-cols-1 md:grid-cols-2"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm font-medium">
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
              <label className="flex flex-col gap-2 text-sm font-medium">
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
              <label className="flex flex-col gap-2 text-sm font-medium md:col-span-2">
                Message
                <textarea
                  name="message"
                  required
                  aria-required="true"
                  className={`${INPUT} min-h-[120px] resize-y`}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </label>
              {status === 'sending' ? (
                <button type="button" disabled className={`${ACCENT_BTN} opacity-70 cursor-not-allowed`}>
                  Sending…
                </button>
              ) : (
                <button type="submit" className={ACCENT_BTN}>
                  Send message
                </button>
              )}
            </form>
          </motion.div>
          {status === 'error' && (
            <p className="text-sm text-red-400">{formError || 'Message could not be sent. Try again.'}</p>
          )}
          {status === 'success' && (
            <p className="text-sm text-accent">Message sent! I’ll get back to you.</p>
          )}
          <p className="mt-2 text-[15px] text-muted">habeebullahbadmus@gmail.com</p>
        </section>
      </main>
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
    }, isStatic ? 0 : 16);
    return () => clearInterval(timer);
  }, [value, isStatic]);

  return <div className="text-[28px] md:text-[40px] font-black">{display}</div>;
}
