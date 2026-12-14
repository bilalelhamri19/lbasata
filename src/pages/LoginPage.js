import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import './LoginPage.css';

export default function LoginPage() {
  usePageMeta('تسجيل الدخول', 'تسجيل دخول المدير إلى لوحة إدارة مجلة البساطة');
  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page fade-up">
      <div className="login-card">
        <div className="login-card__header">
          <div className="login-card__icon">
            <Lock size={22} aria-hidden="true" />
          </div>
          <span className="en-label login-card__eyebrow">AL BASATA STUDIO</span>
          <h1 className="login-card__title">تسجيل دخول الإدارة</h1>
          <p className="login-card__desc">
            أدخل بيانات حسابك لإدارة مقالات وتصنيفات مجلة البساطة.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="login-email">البريد الإلكتروني</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@albasata.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="login-field">
            <label htmlFor="login-password">كلمة المرور</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="btn-primary login-submit"
            disabled={submitting}
          >
            {submitting ? 'جاري التحقق...' : 'دخول إلى لوحة التحكم'}
          </button>
        </form>

        <div className="login-card__footer">
          <Link to="/" className="login-back">
            <ArrowRight size={15} aria-hidden="true" />
            <span>العودة إلى المجلة</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
