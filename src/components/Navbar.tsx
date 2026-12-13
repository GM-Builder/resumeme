import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const NAV_ITEMS = [
  { name: 'Home', id: 'home' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'About', id: 'selfTaught' },
  { name: 'Contact', id: 'contact' },
];

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const router = useRouter();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (router.pathname !== '/') return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        root: null,
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [router.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (!element) return;
    const navbar = document.querySelector('nav');
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: 'smooth',
    });
  };

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        isScrolled
          ? 'bg-[color:var(--nav-backdrop)] backdrop-blur-md border-b border-[color:var(--border-hairline)] shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-2 font-mono text-sm font-medium text-[color:var(--fg-primary)] hover:text-[color:var(--accent-ink)] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[color:var(--bg-subtle)] border border-[color:var(--border-hairline)] text-xs text-[color:var(--accent-ink)]">
            FA
          </span>
          <span className="hidden sm:inline">faisalfarizi</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = router.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[color:var(--bg-subtle)] text-[color:var(--accent-ink)]'
                    : 'text-[color:var(--fg-secondary)] hover:text-[color:var(--fg-primary)] hover:bg-[color:var(--bg-subtle)]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={!isDarkMode}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[color:var(--bg-surface)] border border-[color:var(--border-hairline)] text-[color:var(--fg-secondary)] hover:text-[color:var(--accent-ink)] hover:border-[color:var(--border-strong)] transition-colors"
          >
            {isDarkMode ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[color:var(--bg-surface)] border border-[color:var(--border-hairline)] text-[color:var(--fg-primary)] hover:text-[color:var(--accent-ink)] hover:border-[color:var(--border-strong)] transition-colors"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMobileMenuOpen ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[color:var(--bg-surface)] border-t border-[color:var(--border-hairline)] px-5 py-3 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = router.pathname === '/' && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    className={`w-full text-left min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[color:var(--bg-subtle)] text-[color:var(--accent-ink)]'
                        : 'text-[color:var(--fg-secondary)] hover:bg-[color:var(--bg-subtle)] hover:text-[color:var(--fg-primary)]'
                    }`}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
