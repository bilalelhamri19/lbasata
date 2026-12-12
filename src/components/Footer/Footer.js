import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand">
            <svg
              width="28"
              height="28"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="8" fill="#A68A64" fillOpacity="0.15" stroke="#A68A64" strokeWidth="2" />
              <circle cx="32" cy="30" r="14" stroke="#A68A64" strokeWidth="2.5" />
              <circle cx="32" cy="30" r="3.5" fill="#F8F6F1" />
              <path
                d="M16 48C22 44 42 44 48 48"
                stroke="#A68A64"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="footer__brand-ar">البساطة</span>
            <span className="footer__brand-en en-label">AL BASATA</span>
          </Link>
          <p className="footer__slogan">«في البساطة جمال، وفي الوعي حياة.»</p>
          <p className="footer__desc">
            مجلة رقمية عربية تُعنى بالوعي، علم النفس، التطوير الذاتي، والتأملات الهادئة في معنى الحياة.
          </p>
        </div>

        <div className="footer__links-col">
          <h3 className="footer__heading">استكشف</h3>
          <ul className="footer__list">
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/articles">أرشيف المقالات</Link></li>
            <li><Link to="/categories">التصنيفات</Link></li>
            <li><Link to="/about">عن البساطة</Link></li>
          </ul>
        </div>

        <div className="footer__links-col">
          <h3 className="footer__heading">تواصل معنا</h3>
          <p className="footer__social-note">تابع رحلة البساطة اليومية على منصات التواصل:</p>
          <div className="footer__socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="فيسبوك"
              className="footer__social-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="إنستغرام"
              className="footer__social-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="يوتيوب"
              className="footer__social-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
            <a
              href="mailto:hello@albasata.com"
              aria-label="البريد الإلكتروني"
              className="footer__social-link"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {currentYear} البساطة | AL BASATA. جميع الحقوق محفوظة.</p>
          <Link to="/admin" className="footer__admin">إدارة المحتوى</Link>
        </div>
      </div>
    </footer>
  );
}
