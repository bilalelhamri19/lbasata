import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import './ArticlesPage.css';

const PAGE_SIZE = 6;

export default function ArticlesPage() {
  usePageMeta('أرشيف المقالات', 'مجموعة مختارة من المقالات والتأملات في الوعي، علم النفس، وتطوير الذات.');
  const { publishedArticles, categories, loading } = useContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredArticles = useMemo(() => {
    return publishedArticles.filter((article) => {
      const matchesCat =
        selectedCategory === 'all' || article.categoryId === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.content.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [publishedArticles, selectedCategory, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setVisibleCount(PAGE_SIZE);
  };

  if (loading) {
    return (
      <div className="container page-loading">
        <p>جاري تحميل المقالات...</p>
      </div>
    );
  }

  return (
    <div className="articles-page fade-up">
      <header className="page-header">
        <div className="container">
          <span className="en-label page-header__eyebrow">EDITORIAL ARCHIVE</span>
          <h1 className="page-header__title">أرشيف المقالات</h1>
          <p className="page-header__desc">
            مجموعة مختارة من المقالات والتأملات في الوعي، علم النفس، وتطوير الذات.
          </p>
        </div>
      </header>

      <section className="articles-controls">
        <div className="container articles-controls__inner">
          <div className="search-box">
            <Search size={18} className="search-box__icon" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="ابحث عن مقال أو فكرة..."
              aria-label="ابحث في المقالات"
              className="search-box__input"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-box__clear"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="filter-pills" role="tablist" aria-label="تصفية حسب التصنيف">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`filter-pill ${selectedCategory === 'all' ? 'filter-pill--active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              الكل
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill ${selectedCategory === cat.id ? 'filter-pill--active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="articles-grid-section">
        <div className="container">
          {visibleArticles.length > 0 ? (
            <>
              <div className="articles-grid">
                {visibleArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {hasMore && (
                <div className="articles-load-more">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    عرض المزيد من المقالات
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <p className="empty-state__title">لم نعثر على مقالات مطابقة</p>
              <p className="empty-state__desc">
                جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                عرض جميع المقالات
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
