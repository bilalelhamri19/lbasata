import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, Globe, PlayCircle, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand">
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
              <Share2 size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="إنستغرام"
              className="footer__social-link"
            >
              <Globe size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="يوتيوب"
              className="footer__social-link"
            >
              <PlayCircle size={18} />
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
