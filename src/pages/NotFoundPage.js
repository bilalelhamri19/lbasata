import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('الصفحة غير موجودة', 'عذراً، الصفحة التي تبحث عنها غير متوفرة.');

  return (
    <div
      className="container fade-up"
      style={{ padding: '110px 24px', textAlign: 'center', maxWidth: '600px' }}
    >
      <span
        className="en-label"
        style={{ color: 'var(--accent)', display: 'block', marginBottom: '12px' }}
      >
        404 — NOT FOUND
      </span>
      <h1 style={{ fontSize: '2.2rem', marginBottom: '16px' }}>
        الصفحة غير موجودة
      </h1>
      <p
        style={{
          color: 'var(--text-secondary)',
          fontSize: '1.05rem',
          marginBottom: '32px',
          lineHeight: 1.8,
        }}
      >
        ربما تم نقل هذه الصفحة أو حذفها، أو أن الرابط غير صحيح. يمكنك العودة إلى
        الصفحة الرئيسية أو تصفح أرشيف المقالات.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <Link to="/" className="btn-primary">
          <ArrowRight size={17} aria-hidden="true" />
          <span>العودة للرئيسية</span>
        </Link>
        <Link to="/articles" className="btn-secondary">
          تصفح المقالات
        </Link>
      </div>
    </div>
  );
}
