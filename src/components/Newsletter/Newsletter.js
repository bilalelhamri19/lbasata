import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';
import { contentService } from '../../services/contentService';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | error

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      return;
    }
    const res = contentService.subscribeNewsletter(trimmed);
    if (res.success) {
      setStatus('success');
      setEmail('');
    } else {
      setStatus('error');
    }
  };

  return (
    <section className="newsletter">
      <div className="container newsletter__inner">
        <div className="newsletter__content">
          <span className="en-label newsletter__eyebrow">AL BASATA LETTERS</span>
          <h2 className="newsletter__title">رسائل أسبوعية هادئة إلى بريدك</h2>
          <p className="newsletter__desc">
            نرسل لك كل أسبوع مقالاً مختاراً، وتأملاً قصيراً يذكّرك بالهدوء وسط زحام الأيام. بلا إزعاج، وبلا رسائل متكررة.
          </p>
        </div>

        <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
          <div className="newsletter__input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="أدخل بريدك الإلكتروني..."
              aria-label="البريد الإلكتروني"
              className="newsletter__input"
              required
            />
            <button type="submit" className="btn-primary newsletter__submit">
              <span>اشترك</span>
              <Send size={16} aria-hidden="true" />
            </button>
          </div>

          {status === 'success' && (
            <p className="newsletter__feedback newsletter__feedback--success">
              <Check size={16} aria-hidden="true" />
              <span>شكراً لانضمامك إلى رسائل البساطة.</span>
            </p>
          )}
          {status === 'error' && (
            <p className="newsletter__feedback newsletter__feedback--error">
              يرجى إدخال بريد إلكتروني صحيح.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
