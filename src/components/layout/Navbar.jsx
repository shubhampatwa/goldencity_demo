import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur-md ${
        scrolled
          ? 'bg-white/85 dark:bg-secondary-900/85 shadow-sm border-b border-secondary-200/60 dark:border-secondary-800/60'
          : 'bg-white/60 dark:bg-secondary-900/60'
      }`}
    >
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center group">
            <svg width="30" height="35" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:rotate-12">
              <circle cx="15" cy="20" r="10" stroke="#0682ff" />
              <circle cx="15" cy="20" r="6" stroke="#0682ff" strokeWidth="3" />
            </svg>
            <span className="text-2xl font-bold text-primary-600 dark:text-primary-400 mt-1.5">GoldenCity</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {navigation.map((item) => {
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative px-2 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-secondary-600 hover:text-primary-600 dark:text-secondary-300 dark:hover:text-primary-400'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-primary-500 transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
            <ThemeToggle />
            <button className="btn">Connect</button>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-2 pb-4 space-y-1">
            {navigation.map((item) => {
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    active
                      ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40'
                      : 'text-secondary-700 dark:text-secondary-200 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-secondary-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
            <button
              className="w-full text-left block mt-2 px-3 py-2 rounded-md text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
              onClick={() => setIsOpen(false)}
            >
              Connect
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
