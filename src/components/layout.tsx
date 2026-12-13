import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  title = 'Faisal Alfarizi | AI-Native Product Builder',
  description = 'AI-Native Product Builder shipping complete web and AI products end to end — product design, full-stack architecture, LLM automation, and production delivery.',
}) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    const prefersDark = savedMode !== null ? savedMode === 'true' : true;
    setIsDarkMode(prefersDark);
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('darkMode', String(next));
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <div className={`min-h-dvh flex flex-col bg-gradient ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-[var(--accent-fg)] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <main id="main-content" className="flex-grow pt-20">
        {children}
      </main>

      <footer className="py-8 border-t border-[color:var(--border-hairline)] text-center text-sm text-[color:var(--fg-muted)] relative z-10">
        <div className="container mx-auto px-6 lg:px-12">
          <p>© 2026 Faisal Alfarizi. Built and shipped end to end.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
