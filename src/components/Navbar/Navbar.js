import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: 'الرئيسية', end: true },
    { to: '/articles', label: 'المقالات' },
    { to: '/categories', label: 'التصنيفات' },
    { to: '/about', label: 'عن البساطة' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="البساطة - الرئيسية">
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="navbar__logo"
          >
            <rect width="64" height="64" rx="8" fill="#25231F" />
            <circle cx="32" cy="30" r="14" stroke="#A68A64" strokeWidth="2.5" />
            <circle cx="32" cy="30" r="3.5" fill="#F8F6F1" />
            <path
              d="M16 48C22 44 42 44 48 48"
              stroke="#A68A64"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="navbar__brand-ar">البساطة</span>
          <span className="navbar__brand-divider" aria-hidden="true">|</span>
          <span className="navbar__brand-en en-label">AL BASATA</span>
        </Link>

        <nav className="navbar__nav" aria-label="التنقل الرئيسي">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          {user && (
            <Link to="/admin" className="navbar__admin-link">
              إدارة المحتوى
            </Link>
          )}
          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile" role="dialog" aria-label="قائمة الجوال">
          <nav className="navbar__mobile-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {user && (
              <Link to="/admin" className="navbar__mobile-link navbar__mobile-admin">
                إدارة المحتوى
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
