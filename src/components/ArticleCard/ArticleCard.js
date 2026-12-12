import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import './ArticleCard.css';

export default function ArticleCard({ article, variant = 'default' }) {
  const { categories } = useContent();
  const category = categories.find((c) => c.id === article.categoryId);

  return (
    <article className={`article-card article-card--${variant}`}>
      <Link to={`/articles/${article.slug}`} className="article-card__image-wrap">
        <img
          src={article.coverImage}
          alt={article.title}
          className="article-card__image"
          loading="lazy"
        />
      </Link>

      <div className="article-card__body">
        {category && (
          <Link to={`/categories/${category.slug}`} className="article-card__category">
            {category.name}
          </Link>
        )}

        <h3 className="article-card__title">
          <Link to={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="article-card__excerpt">{article.excerpt}</p>

        <div className="article-card__meta">
          <span className="article-card__meta-item">
            <Calendar size={14} aria-hidden="true" />
            <time dateTime={article.date}>{article.date}</time>
          </span>
          <span className="article-card__meta-item">
            <Clock size={14} aria-hidden="true" />
            <span>{article.readingTime}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
