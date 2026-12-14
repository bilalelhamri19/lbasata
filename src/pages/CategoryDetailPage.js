import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import ArticleCard from '../components/ArticleCard/ArticleCard';

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const { categories, publishedArticles, loading } = useContent();
  const category = categories.find((c) => c.slug === slug);

  usePageMeta(category?.name, category?.description);

  if (loading) {
    return (
      <div className="container page-loading">
        <p>جاري التحميل...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '12px' }}>التصنيف غير موجود</h1>
        <Link to="/categories" className="btn-primary">
          العودة إلى التصنيفات
        </Link>
      </div>
    );
  }

  const categoryArticles = publishedArticles.filter(
    (a) => a.categoryId === category.id
  );

  return (
    <div className="fade-up">
      <header className="page-header">
        <div className="container">
          <Link
            to="/categories"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--accent)',
              fontSize: '0.9rem',
              marginBottom: '14px',
            }}
          >
            <ArrowRight size={15} aria-hidden="true" />
            <span>جميع التصنيفات</span>
          </Link>
          <h1 className="page-header__title">{category.name}</h1>
          <p className="page-header__desc">{category.description}</p>
        </div>
      </header>

      <section className="container" style={{ padding: '56px 24px 40px' }}>
        {categoryArticles.length > 0 ? (
          <div className="articles-grid">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state__title">لا توجد مقالات في هذا التصنيف بعد</p>
            <p className="empty-state__desc">
              نعمل على إعداد مقالات جديدة ومثرية لهذا المسار قريباً.
            </p>
            <Link to="/articles" className="btn-secondary">
              تصفح جميع المقالات
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
