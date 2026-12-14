import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';

export default function CategoriesPage() {
  usePageMeta('التصنيفات', 'سبعة مسارات معرفية وروحية تجمع بين الوعي، علم النفس، وفهم الذات.');
  const { categories, publishedArticles, loading } = useContent();

  if (loading) {
    return (
      <div className="container page-loading">
        <p>جاري تحميل التصنيفات...</p>
      </div>
    );
  }

  return (
    <div className="fade-up">
      <header className="page-header">
        <div className="container">
          <span className="en-label page-header__eyebrow">CATEGORIES</span>
          <h1 className="page-header__title">تصنيفات البساطة</h1>
          <p className="page-header__desc">
            سبعة مسارات معرفية وروحية تجمع بين الوعي، علم النفس، وفهم الذات.
          </p>
        </div>
      </header>

      <section className="container" style={{ padding: '56px 24px 40px' }}>
        <div className="topics-grid">
          {categories.map((cat) => {
            const count = publishedArticles.filter(
              (a) => a.categoryId === cat.id
            ).length;
            return (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                className="topic-card"
              >
                <div className="topic-card__top">
                  <Compass size={18} className="topic-card__icon" aria-hidden="true" />
                  <ArrowLeft size={16} className="topic-card__arrow" aria-hidden="true" />
                </div>
                <h2 className="topic-card__title">{cat.name}</h2>
                <p className="topic-card__desc" style={{ marginBottom: '16px' }}>
                  {cat.description}
                </p>
                <span
                  style={{
                    marginTop: 'auto',
                    fontSize: '0.82rem',
                    color: 'var(--accent)',
                    fontWeight: 500,
                  }}
                >
                  {count} {count === 1 ? 'مقال' : 'مقالات'}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
