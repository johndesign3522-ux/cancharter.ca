import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/cancharterPages';
import { prefetchRouteChunk } from '../utils/routeLoaders';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Aircraft', route: '/aircraft' },
  { label: 'Locations', route: '/locations' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/15 bg-[#061830]/82 backdrop-blur-md text-white">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:px-12">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38A3E8] whitespace-nowrap shrink-0"
          aria-label="CanCharter Aviation Home"
        >
          <BrandMark light />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-white/85"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onMouseEnter={() => prefetchRouteChunk(item.route)}
                onFocus={() => prefetchRouteChunk(item.route)}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38A3E8] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white underline decoration-[#38A3E8] decoration-2 underline-offset-8'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onMouseEnter={() => prefetchRouteChunk('/request-quote')}
            onFocus={() => prefetchRouteChunk('/request-quote')}
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/request-quote');
            }}
            className="btn-primary-sky hidden sm:inline-flex min-h-[38px] items-center justify-center px-4 py-2 text-xs font-semibold tracking-wider uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/20 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-[#061830] px-6 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                className="flex min-h-[44px] items-center text-sm font-medium tracking-wide uppercase text-white/90 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/request-quote');
              }}
              className="btn-primary-sky mt-3 flex min-h-[44px] w-full items-center justify-center px-5 py-2.5 text-sm uppercase tracking-wider cursor-pointer"
            >
              Request Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
