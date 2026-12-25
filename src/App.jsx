import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Timeline from './components/Timeline';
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
      return localStorage.getItem('nitesh-theme-v2') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navHidden, setNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [modalData, setModalData] = useState(null);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nitesh-theme-v2', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    let ticking = false;
    const sectionIds = ['home', 'about', 'stack', 'projects', 'interests', 'contact'];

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
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="blueprint-grid" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />

      <Navbar
        activeSection={activeSection}
        hidden={navHidden}
        onOpenResume={openResume}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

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
      <TechStack />
      <Timeline />
      <InterludeBanner onOpenResume={openResume} />
      <Projects onOpenCase={setModalData} />
      <Passions />
      <Contact />
      <Footer />

      <Modal data={modalData} onClose={() => setModalData(null)} />
    </>
  );
}
