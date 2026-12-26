import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '../data/cafeData';
import { Icon } from './Icons';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
      const sections = ['home', 'signatures', 'about', 'menu', 'gallery', 'visit'];
      const offset = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= offset) {
          const id = sections[i] === 'signatures' ? '#home' : `#${sections[i]}`;
          setActiveHash(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleLinkClick = (href) => {
    if (href) setActiveHash(href);
    setIsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-200 ${isScrolled || isOpen
          ? 'border-sesame bg-[#FFFDFA]/95 shadow-pill backdrop-blur-md'
          : 'border-sesame/75 bg-[#FFFDFA]/95 backdrop-blur-sm'
        }`}
    >
      <div className="editorial-container flex h-[68px] items-center justify-between md:h-[74px]">
        {/* Brand Wordmark matching the real Neru storefront sign */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="group flex flex-col leading-none text-espresso"
          aria-label="Neru – Pure South Indian Cafe home"
        >
          <span className="font-wordmark text-[26px] font-bold lowercase leading-none tracking-[0.04em] text-[#6B3B2B] transition-colors group-hover:text-sienna md:text-[29px]">
            neru
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-chicory">
            pure south indian cafe
          </span>
        </a>

        {/* Centered Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`relative py-1 text-sm font-medium transition-colors duration-200 ${isActive
                        ? 'text-espresso'
                        : 'text-chicory hover:text-espresso'
                      }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-terracotta transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-[5px] bg-sienna px-4 py-2 text-sm font-medium text-alabaster transition-colors duration-200 hover:bg-espresso"
          >
            Explore Menu
          </a>
          <span className="h-4 w-px bg-sesame" aria-hidden="true" />
          <a
            href="#order-online"
            className="text-sm font-medium text-chicory transition-colors hover:text-sienna"
          >
            Order Online
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-sesame bg-alabaster text-espresso transition-colors hover:bg-sandalwood md:hidden"
        >
          <Icon name={isOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-sesame bg-[#FFFDFA] md:hidden"
        >
          <div className="editorial-container flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="border-b border-sesame/50 py-3 text-base font-medium text-espresso transition-colors last:border-b-0 hover:text-sienna"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a
                href="#menu"
                onClick={() => handleLinkClick('#menu')}
                className="inline-flex items-center justify-center rounded-[5px] bg-sienna px-4 py-3 text-sm font-medium text-alabaster transition-colors hover:bg-espresso"
              >
                Explore Menu
              </a>
              <a
                href="#order-online"
                onClick={() => handleLinkClick('#order-online')}
                className="inline-flex items-center justify-center rounded-[5px] border border-sesame bg-alabaster px-4 py-3 text-sm font-medium text-espresso transition-colors hover:border-espresso"
              >
                Order Online
              </a>
            </div>
            <p className="mt-3 text-center text-[11px] text-chicory">
              {SITE.locationShort}
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
