import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import InterludeBanner from './components/InterludeBanner';
import Projects from './components/Projects';
import Passions from './components/Passions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';
import { RESUME_MODAL } from './data/portfolioData';

const TICKER_ITEMS = [
  'Full-Stack Developer',
  'Backend Developer',
  'UI/UX Design Developer',
  'System Designer (HLD & LLD)',
  'AWS Cloud Club @ AKGEC',
  'TypeScript • React • Express',
  'PostgreSQL • MongoDB • Prisma',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('nitesh-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navHidden, setNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [modalData, setModalData] = useState(null);
  const lastScrollRef = useRef(0);

  // Apply Midnight Navy (dark) or Warm Sand (light)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nitesh-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  // Smooth scroll progress + auto-hide navbar on scroll down + hero parallax value
  useEffect(() => {
    let ticking = false;
    const sectionIds = ['home', 'about', 'projects', 'interests', 'contact'];

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxH = document.documentElement.scrollHeight - window.innerHeight;
        setScrollY(y);
        setScrollProgress(maxH > 0 ? (y / maxH) * 100 : 0);

        if (y > 220 && y > lastScrollRef.current + 6) {
          setNavHidden(true);
        } else if (y < lastScrollRef.current - 6 || y < 120) {
          setNavHidden(false);
        }
        lastScrollRef.current = y;

        const pos = y + 240;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
            setActiveSection(id);
            break;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Spotlight mouse tracking inside liquid-glass cards
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.('.liquid-glass');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const openResume = () => setModalData(RESUME_MODAL);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="blueprint-grid" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />

      <Navbar activeSection={activeSection} hidden={navHidden} onOpenResume={openResume} />

      <Hero scrollY={scrollY} onOpenResume={openResume} />

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <React.Fragment key={`${item}-${idx}`}>
              <span>{item}</span>
              <b>//</b>
            </React.Fragment>
          ))}
        </div>
      </div>

      <About />
      <InterludeBanner onOpenResume={openResume} />
      <Projects onOpenCase={setModalData} />
      <Passions />
      <Contact />
      <Footer />

      <button
        className="theme-fab"
        type="button"
        aria-label="Switch Theme"
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      >
        <span className="theme-swatch" />
        <span>{theme === 'dark' ? 'Midnight Navy' : 'Warm Sand'}</span>
      </button>

      <Modal data={modalData} onClose={() => setModalData(null)} />
    </>
  );
}
