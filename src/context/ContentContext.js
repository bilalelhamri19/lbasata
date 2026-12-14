import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { contentService } from '../services/contentService';
import { INITIAL_ARTICLES, INITIAL_CATEGORIES } from '../data/initialData';
import { supabase } from '../services/supabaseClient';

const ContentContext = createContext(null);

function mapArticleFromDb(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt || '',
    content: row.content,
    categoryId: row.category_id,
    author: row.author || 'أسرة تحرير البساطة',
    date: row.date,
    readingTime: row.reading_time || '4 دقائق',
    coverImage: row.cover_image || '',
    featured: Boolean(row.featured),
    published: Boolean(row.published),
  };
}

function mapArticleToDb(art) {
  return {
    id: art.id,
    title: art.title,
    slug: art.slug,
    excerpt: art.excerpt,
    content: art.content,
    category_id: art.categoryId,
    author: art.author,
    date: art.date,
    reading_time: art.readingTime,
    cover_image: art.coverImage,
    featured: art.featured,
    published: art.published,
  };
}

export function ContentProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [{ data: catRows, error: catErr }, { data: artRows, error: artErr }] =
          await Promise.all([
            supabase.from('categories').select('*'),
            supabase.from('articles').select('*').order('date', { ascending: false }),
          ]);

        if (!active) return;

        if (!catErr && catRows) {
          if (catRows.length > 0) {
            setCategories(catRows);
            contentService.saveCategories(catRows);
          } else {
            setCategories(contentService.getCategories());
          }
        } else {
          setCategories(contentService.getCategories());
        }

        if (!artErr && artRows) {
          const mapped = artRows.map(mapArticleFromDb);
          setArticles(mapped);
          contentService.saveArticles(mapped);
        } else {
          setArticles(contentService.getArticles());
        }
      } catch {
        if (!active) return;
        setArticles(contentService.getArticles());
        setCategories(contentService.getCategories());
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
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
    async (articleData) => {
      const newArticle = {
        ...articleData,
        id: `art-${Date.now()}`,
        date: articleData.date || new Date().toISOString().split('T')[0],
      };
      const base = newArticle.featured
        ? articles.map((a) => ({ ...a, featured: false }))
        : articles;
      persistArticles([newArticle, ...base]);
      if (newArticle.featured) {
        await supabase.from('articles').update({ featured: false }).neq('id', newArticle.id);
      }
      await supabase.from('articles').insert(mapArticleToDb(newArticle));
      return newArticle;
    },
    [articles, persistArticles]
  );

  const updateArticle = useCallback(
    async (id, updatedFields) => {
      const next = articles.map((art) => {
        if (art.id === id) return { ...art, ...updatedFields };
        return updatedFields.featured ? { ...art, featured: false } : art;
      });
      persistArticles(next);
      if (updatedFields.featured) {
        await supabase.from('articles').update({ featured: false }).neq('id', id);
      }
      const updated = next.find((a) => a.id === id);
      if (updated) {
        await supabase.from('articles').upsert(mapArticleToDb(updated));
      }
    },
    [articles, persistArticles]
  );

  const deleteArticle = useCallback(
    async (id) => {
      persistArticles(articles.filter((art) => art.id !== id));
      await supabase.from('articles').delete().eq('id', id);
    },
    [articles, persistArticles]
  );

  const togglePublish = useCallback(
    async (id) => {
      const target = articles.find((a) => a.id === id);
      if (!target) return;
      const nextPublished = !target.published;
      const next = articles.map((art) =>
        art.id === id ? { ...art, published: nextPublished } : art
      );
      persistArticles(next);
      await supabase
        .from('articles')
        .update({ published: nextPublished })
        .eq('id', id);
    },
    [articles, persistArticles]
  );

  const toggleFeatured = useCallback(
    async (id) => {
      const target = articles.find((a) => a.id === id);
      if (!target) return;
      const nextFeatured = !target.featured;
      const next = articles.map((art) => ({
        ...art,
        featured: art.id === id ? nextFeatured : nextFeatured ? false : art.featured,
      }));
      persistArticles(next);
      if (nextFeatured) {
        await supabase.from('articles').update({ featured: false }).neq('id', id);
      }
      await supabase
        .from('articles')
        .update({ featured: nextFeatured })
        .eq('id', id);
    },
    [articles, persistArticles]
  );

  const addCategory = useCallback(
    async (catData) => {
      const newCat = {
        ...catData,
        id: `cat-${Date.now()}`,
      };
      persistCategories([...categories, newCat]);
      await supabase.from('categories').insert(newCat);
      return newCat;
    },
    [categories, persistCategories]
  );

  const deleteCategory = useCallback(
    async (id) => {
      persistCategories(categories.filter((cat) => cat.id !== id));
      await supabase.from('categories').delete().eq('id', id);
    },
    [categories, persistCategories]
  );

  const seedDefaultData = useCallback(async () => {
    await supabase.from('categories').upsert(INITIAL_CATEGORIES);
    const dbArticles = INITIAL_ARTICLES.map(mapArticleToDb);
    await supabase.from('articles').upsert(dbArticles);
    persistCategories(INITIAL_CATEGORIES);
    persistArticles(INITIAL_ARTICLES);
  }, [persistArticles, persistCategories]);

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
    seedDefaultData,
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
