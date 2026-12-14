import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  Share2,
  Check,
  ArrowRight,
  ArrowLeft,
  List,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import './ArticleDetailsPage.css';

export default function ArticleDetailsPage() {
  const { slug } = useParams();
  const { publishedArticles, categories, loading } = useContent();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const articleIndex = publishedArticles.findIndex((a) => a.slug === slug);
  const article = articleIndex >= 0 ? publishedArticles[articleIndex] : null;

  usePageMeta(article?.title, article?.excerpt);

  const category = article
    ? categories.find((c) => c.id === article.categoryId)
    : null;

  const { toc, blocks } = useMemo(() => {
    if (!article) return { toc: [], blocks: [] };
    const lines = article.content.split('\n');
    const extractedToc = [];
    const parsedBlocks = [];

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (trimmed.startsWith('## ')) {
        const text = trimmed.replace(/^##\s+/, '');
        const id = `section-${idx}`;
        extractedToc.push({ id, text });
        parsedBlocks.push({ type: 'h2', id, text });
      } else if (trimmed.startsWith('- ')) {
        parsedBlocks.push({ type: 'li', text: trimmed.replace(/^-\s+/, '') });
      } else {
        parsedBlocks.push({ type: 'p', text: trimmed });
      }
    });

    return { toc: extractedToc, blocks: parsedBlocks };
  }, [article]);

  if (loading) {
    return (
      <div className="container page-loading">
        <p>جاري تحميل المقال...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '12px' }}>المقال غير موجود</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          ربما تم نقل المقال أو حذفه.
        </p>
        <Link to="/articles" className="btn-primary">
          العودة إلى المقالات
        </Link>
      </div>
    );
  }

  const prevArticle =
    articleIndex < publishedArticles.length - 1
      ? publishedArticles[articleIndex + 1]
      : null;
  const nextArticle =
    articleIndex > 0 ? publishedArticles[articleIndex - 1] : null;

  const relatedArticles = publishedArticles
    .filter((a) => a.id !== article.id && a.categoryId === article.categoryId)
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <article className="article-detail fade-up">
      <header className="article-detail__header">
        <div className="reading-container">
          {category && (
            <Link
              to={`/categories/${category.slug}`}
              className="article-detail__category"
            >
              {category.name}
            </Link>
          )}
          <h1 className="article-detail__title">{article.title}</h1>
          <p className="article-detail__excerpt">{article.excerpt}</p>

          <div className="article-detail__meta">
            <span className="article-detail__meta-item">
              <User size={15} aria-hidden="true" />
              <span>{article.author}</span>
            </span>
            <span className="article-detail__meta-item">
              <Calendar size={15} aria-hidden="true" />
              <time dateTime={article.date}>{article.date}</time>
            </span>
            <span className="article-detail__meta-item">
              <Clock size={15} aria-hidden="true" />
              <span>{article.readingTime}</span>
            </span>
          </div>
        </div>
      </header>

      <div className="container article-detail__cover-wrap">
        <img
          src={article.coverImage}
          alt={article.title}
          className="article-detail__cover"
        />
      </div>

      <div className="reading-container article-detail__body-wrap">
        {toc.length > 0 && (
          <nav className="article-toc" aria-label="فهرس المقال">
            <div className="article-toc__title">
              <List size={16} aria-hidden="true" />
              <span>محتويات المقال</span>
            </div>
            <ul className="article-toc__list">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="article-detail__content">
          {blocks.map((block, i) => {
            if (block.type === 'h2') {
              return (
                <h2 key={i} id={block.id} className="article-detail__h2">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'li') {
              return (
                <p key={i} className="article-detail__li">
                  • {block.text}
                </p>
              );
            }
            return (
              <p key={i} className="article-detail__p">
                {block.text}
              </p>
            );
          })}
        </div>

        {/* Share Bar */}
        <div className="article-share">
          <span className="article-share__label">
            <Share2 size={16} aria-hidden="true" />
            <span>شارك المقال</span>
          </span>
          <div className="article-share__actions">
            <button
              type="button"
              onClick={handleCopyLink}
              className="article-share__btn"
            >
              {copied ? <Check size={15} /> : null}
              <span>{copied ? 'تم نسخ الرابط' : 'نسخ الرابط'}</span>
            </button>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                window.location.href
              )}`}
              target="_blank"
              rel="noreferrer"
              className="article-share__btn"
            >
              فيسبوك
            </a>
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <nav className="article-nav" aria-label="التنقل بين المقالات">
          <div className="article-nav__slot">
            {prevArticle && (
              <Link
                to={`/articles/${prevArticle.slug}`}
                className="article-nav__link"
              >
                <span className="article-nav__dir">
                  <ArrowRight size={15} aria-hidden="true" />
                  <span>المقال السابق</span>
                </span>
                <span className="article-nav__title">{prevArticle.title}</span>
              </Link>
            )}
          </div>
          <div className="article-nav__slot article-nav__slot--next">
            {nextArticle && (
              <Link
                to={`/articles/${nextArticle.slug}`}
                className="article-nav__link"
              >
                <span className="article-nav__dir">
                  <span>المقال التالي</span>
                  <ArrowLeft size={15} aria-hidden="true" />
                </span>
                <span className="article-nav__title">{nextArticle.title}</span>
              </Link>
            )}
          </div>
        </nav>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="related-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">مقالات ذات صلة</h2>
            </div>
            <div className="articles-grid">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
