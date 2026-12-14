import { INITIAL_ARTICLES, INITIAL_CATEGORIES } from '../data/initialData';

const ARTICLES_KEY = 'albasata_articles_v3';
const CATEGORIES_KEY = 'albasata_categories_v1';
const NEWSLETTER_KEY = 'albasata_newsletter_v1';

/**
 * Data access layer abstracting localStorage.
 * Designed so methods can be swapped for async API calls in the future.
 */
export const contentService = {
  getCategories() {
    try {
      const raw = localStorage.getItem(CATEGORIES_KEY);
      if (!raw) {
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(INITIAL_CATEGORIES));
        return INITIAL_CATEGORIES;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_CATEGORIES;
    }
  },

  saveCategories(categories) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    return categories;
  },

  getArticles() {
    try {
      const raw = localStorage.getItem(ARTICLES_KEY);
      if (!raw) {
        localStorage.setItem(ARTICLES_KEY, JSON.stringify(INITIAL_ARTICLES));
        return INITIAL_ARTICLES;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_ARTICLES;
    }
  },

  saveArticles(articles) {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
    return articles;
  },

  subscribeNewsletter(email) {
    try {
      const raw = localStorage.getItem(NEWSLETTER_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!list.includes(email)) {
        list.push(email);
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(list));
      }
      return { success: true };
    } catch {
      return { success: false };
    }
  },
};
