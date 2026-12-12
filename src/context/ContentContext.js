import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { contentService } from '../services/contentService';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setArticles(contentService.getArticles());
    setCategories(contentService.getCategories());
    setLoading(false);
  }, []);

  const persistArticles = useCallback((nextArticles) => {
    setArticles(nextArticles);
    contentService.saveArticles(nextArticles);
  }, []);

  const persistCategories = useCallback((nextCategories) => {
    setCategories(nextCategories);
    contentService.saveCategories(nextCategories);
  }, []);

  const addArticle = useCallback(
    (articleData) => {
      const newArticle = {
        ...articleData,
        id: `art-${Date.now()}`,
        date: articleData.date || new Date().toISOString().split('T')[0],
      };
      persistArticles([newArticle, ...articles]);
      return newArticle;
    },
    [articles, persistArticles]
  );

  const updateArticle = useCallback(
    (id, updatedFields) => {
      const next = articles.map((art) =>
        art.id === id ? { ...art, ...updatedFields } : art
      );
      persistArticles(next);
    },
    [articles, persistArticles]
  );

  const deleteArticle = useCallback(
    (id) => {
      persistArticles(articles.filter((art) => art.id !== id));
    },
    [articles, persistArticles]
  );

  const togglePublish = useCallback(
    (id) => {
      const next = articles.map((art) =>
        art.id === id ? { ...art, published: !art.published } : art
      );
      persistArticles(next);
    },
    [articles, persistArticles]
  );

  const toggleFeatured = useCallback(
    (id) => {
      const next = articles.map((art) =>
        art.id === id ? { ...art, featured: !art.featured } : art
      );
      persistArticles(next);
    },
    [articles, persistArticles]
  );

  const addCategory = useCallback(
    (catData) => {
      const newCat = {
        ...catData,
        id: `cat-${Date.now()}`,
      };
      persistCategories([...categories, newCat]);
      return newCat;
    },
    [categories, persistCategories]
  );

  const deleteCategory = useCallback(
    (id) => {
      persistCategories(categories.filter((cat) => cat.id !== id));
    },
    [categories, persistCategories]
  );

  const publishedArticles = articles.filter((a) => a.published);

  const value = {
    articles,
    publishedArticles,
    categories,
    loading,
    addArticle,
    updateArticle,
    deleteArticle,
    togglePublish,
    toggleFeatured,
    addCategory,
    deleteCategory,
  };

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return ctx;
}
