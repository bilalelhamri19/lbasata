import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Sparkles, Compass } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import ArticleCard from '../components/ArticleCard/ArticleCard';
import Newsletter from '../components/Newsletter/Newsletter';
import './HomePage.css';

export default function HomePage() {
  usePageMeta(null, null);
  const { publishedArticles, categories, loading } = useContent();

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>جاري تحميل المجلة...</p>
      </div>
    );
  }

  const featuredArticle =
    publishedArticles.find((a) => a.featured) || publishedArticles[0];
  const latestArticles = publishedArticles
    .filter((a) => !featuredArticle || a.id !== featuredArticle.id)
    .slice(0, 5);

  const leadArticle = latestArticles[0];
  const secondaryArticles = latestArticles.slice(1, 5);

  return (
    <div className="home fade-up">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__brand-tag">
              <span>البساطة</span>
              <span className="hero__dot" aria-hidden="true">•</span>
              <span className="en-label">AL BASATA</span>
            </div>
            <p className="hero__slogan">«في البساطة جمال، وفي الوعي حياة.»</p>
            <h1 className="hero__title">
              أحياناً، كل ما نحتاجه هو أن نرى الأشياء ببساطة.
            </h1>
            <p className="hero__desc">
              مساحة للتأمل، الوعي، فهم الذات، واكتشاف المعنى الحقيقي للحياة.
            </p>
            <div className="hero__actions">
              <Link to="/articles" className="btn-primary">
                <span>اكتشف المقالات</span>
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn-secondary">
                اكتشف البساطة
              </Link>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__image-frame">
              <img
                src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=80"
                alt="إضاءة هادئة وتفاصيل بسيطة تعبر عن السكينة"
                className="hero__image"
              />
            </div>
            <p className="hero__caption">
              مجلة رقمية تُعنى بالهدوء الداخلي والوضوح الفكري
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="en-label featured-section__eyebrow">FEATURED ESSAY</span>
                <h2 className="section-title">المقال المختار</h2>
              </div>
              <Link to="/articles" className="section-link">
                <span>كل المقالات</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="featured-card">
              <Link
                to={`/articles/${featuredArticle.slug}`}
                className="featured-card__image-wrap"
              >
                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.title}
                  className="featured-card__image"
                />
              </Link>
              <div className="featured-card__body">
                <span className="featured-card__badge">اختيار التحرير</span>
                <h3 className="featured-card__title">
                  <Link to={`/articles/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h3>
                <p className="featured-card__excerpt">{featuredArticle.excerpt}</p>
                <div className="featured-card__meta">
                  <span>{featuredArticle.author}</span>
                  <span>•</span>
                  <time dateTime={featuredArticle.date}>{featuredArticle.date}</time>
                  <span>•</span>
                  <span>{featuredArticle.readingTime}</span>
                </div>
                <Link
                  to={`/articles/${featuredArticle.slug}`}
                  className="btn-secondary featured-card__cta"
                >
                  <span>اقرأ المقال كاملاً</span>
                  <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Asymmetric Latest Articles Grid */}
      {latestArticles.length > 0 && (
        <section className="latest-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">أحدث المقالات</h2>
                <p className="section-subtitle">
                  قراءات مختارة في الوعي، علم النفس، وفلسفة الحياة
                </p>
              </div>
              <Link to="/articles" className="section-link">
                <span>تصفح الأرشيف</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="asymmetric-grid">
              {leadArticle && (
                <div className="asymmetric-grid__lead">
                  <ArticleCard article={leadArticle} variant="large" />
                </div>
              )}
              <div className="asymmetric-grid__side">
                {secondaryArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Topics / Categories */}
      <section className="topics-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">مسارات البساطة</h2>
              <p className="section-subtitle">
                استكشف الموضوعات التي تشكل جوهر رحلتنا
              </p>
            </div>
            <Link to="/categories" className="section-link">
              <span>جميع التصنيفات</span>
              <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="topics-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                className="topic-card"
              >
                <div className="topic-card__top">
                  <Compass size={18} className="topic-card__icon" aria-hidden="true" />
                  <ArrowLeft size={16} className="topic-card__arrow" aria-hidden="true" />
                </div>
                <h3 className="topic-card__title">{cat.name}</h3>
                <p className="topic-card__desc">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quranic Reflection Section (Dark Editorial Block) */}
      <section className="quran-section">
        <div className="container quran-section__inner">
          <div className="quran-section__label">
            <BookOpen size={18} aria-hidden="true" />
            <span>تأملات قرآنية</span>
          </div>
          <blockquote className="quran-section__verse">
            «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»
          </blockquote>
          <p className="quran-section__reflection">
            الطمأنينة ليست غياباً للعواصف، بل هي سكون القلب ويقينه وسط الضجيج. حين نعود إلى المعنى الأول، تتسع صدورنا وتهدأ خطواتنا.
          </p>
          <Link to="/categories/quranic-reflections" className="quran-section__link">
            <span>اقرأ المزيد في التأملات القرآنية</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Inspirational Quote Section */}
      <section className="quote-section">
        <div className="container quote-section__inner">
          <Sparkles size={20} className="quote-section__icon" aria-hidden="true" />
          <blockquote className="quote-section__text">
            «البساطة ليست أن نعيش أقل، بل أن نفهم أكثر. هي مساحة نبحث فيها عن الوعي، ونحاول من خلالها فهم أنفسنا والحياة من حولنا.»
          </blockquote>
          <cite className="quote-section__author">— فلسفة البساطة</cite>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
