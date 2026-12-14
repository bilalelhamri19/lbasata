import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Upload,
  ArrowRight,
  FolderPlus,
  LogOut,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import './AdminPage.css';

const EMPTY_FORM = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  categoryId: '',
  author: 'أسرة تحرير البساطة',
  readingTime: '4 دقائق',
  coverImage: '',
  featured: false,
  published: true,
};

export default function AdminPage() {
  usePageMeta('إدارة المحتوى', 'لوحة إدارة مقالات وتصنيفات مجلة البساطة');
  const { user, signOut } = useAuth();
  const {
    articles,
    categories,
    addArticle,
    updateArticle,
    deleteArticle,
    togglePublish,
    toggleFeatured,
    addCategory,
    deleteCategory,
  } = useContent();

  const [activeTab, setActiveTab] = useState('articles'); // articles | categories
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const openNewForm = () => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || '',
    });
    setShowForm(true);
  };

  const openEditForm = (article) => {
    setEditingId(article.id);
    setFormData({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      content: article.content,
      categoryId: article.categoryId,
      author: article.author,
      readingTime: article.readingTime,
      coverImage: article.coverImage,
      featured: article.featured,
      published: article.published,
    });
    setShowForm(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, coverImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveArticle = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    const slug =
      formData.slug.trim() ||
      `article-${Date.now()}`;

    const payload = {
      ...formData,
      slug,
      coverImage:
        formData.coverImage.trim() ||
        'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1000&q=80',
    };

    if (editingId) {
      updateArticle(editingId, payload);
    } else {
      addArticle(payload);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    addCategory({
      name: catName.trim(),
      slug: `cat-${Date.now()}`,
      description: catDesc.trim() || 'تأملات ومقالات مختارة.',
    });
    setCatName('');
    setCatDesc('');
  };

  return (
    <div className="admin-page fade-up">
      <div className="admin-topbar">
        <div className="container admin-topbar__inner">
          <div>
            <span className="en-label admin-topbar__eyebrow">CONTENT STUDIO</span>
            <h1 className="admin-topbar__title">إدارة محتوى البساطة</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {user?.email && (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {user.email}
              </span>
            )}
            <Link to="/" className="btn-secondary">
              <ArrowRight size={16} aria-hidden="true" />
              <span>العودة للمجلة</span>
            </Link>
            <button type="button" className="btn-secondary" onClick={signOut}>
              <LogOut size={16} aria-hidden="true" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container admin-content">
        <p className="admin-notice">
          بيئة إدارة محلية: يتم حفظ التعديلات في المتصفح (localStorage) وهي مهيأة للربط مع واجهة برمجية (API) مستقبلاً.
        </p>

        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${activeTab === 'articles' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            المقالات ({articles.length})
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'favorites' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            المفضلة / المختارة ({articles.filter((a) => a.featured).length})
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'categories' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            التصنيفات ({categories.length})
          </button>
        </div>

        {activeTab === 'articles' && (
          <div className="admin-section">
            <div className="admin-section__header">
              <h2>قائمة المقالات</h2>
              {!showForm && (
                <button type="button" className="btn-primary" onClick={openNewForm}>
                  <Plus size={17} aria-hidden="true" />
                  <span>مقال جديد</span>
                </button>
              )}
            </div>

            {showForm && (
              <form className="admin-form" onSubmit={handleSaveArticle}>
                <h3 className="admin-form__title">
                  {editingId ? 'تعديل المقال' : 'إضافة مقال جديد'}
                </h3>

                <div className="admin-form__grid">
                  <div className="admin-field">
                    <label htmlFor="art-title">عنوان المقال *</label>
                    <input
                      id="art-title"
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="art-slug">الرابط المختصر (Slug)</label>
                    <input
                      id="art-slug"
                      type="text"
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData({ ...formData, slug: e.target.value })
                      }
                      placeholder="مثال: art-of-silence"
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="art-cat">التصنيف</label>
                    <select
                      id="art-cat"
                      value={formData.categoryId}
                      onChange={(e) =>
                        setFormData({ ...formData, categoryId: e.target.value })
                      }
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-field">
                    <label htmlFor="art-author">الكاتب</label>
                    <input
                      id="art-author"
                      type="text"
                      value={formData.author}
                      onChange={(e) =>
                        setFormData({ ...formData, author: e.target.value })
                      }
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="art-time">مدة القراءة</label>
                    <input
                      id="art-time"
                      type="text"
                      value={formData.readingTime}
                      onChange={(e) =>
                        setFormData({ ...formData, readingTime: e.target.value })
                      }
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="art-cover">رابط صورة الغلاف أو رفع صورة</label>
                    <div className="admin-upload-row">
                      <input
                        id="art-cover"
                        type="text"
                        value={formData.coverImage}
                        onChange={(e) =>
                          setFormData({ ...formData, coverImage: e.target.value })
                        }
                        placeholder="https://..."
                      />
                      <label className="admin-upload-btn">
                        <Upload size={16} aria-hidden="true" />
                        <span>رفع</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            handleImageUpload(e);
                            e.target.value = '';
                          }}
                          hidden
                        />
                      </label>
                    </div>
                    {formData.coverImage && (
                      <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={formData.coverImage}
                          alt="معاينة الغلاف"
                          style={{ width: '80px', height: '50px', objectFit: 'cover', borderRadius: '2px', border: '1px solid var(--border-light)' }}
                        />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, coverImage: '' })}
                          style={{ fontSize: '0.82rem', color: '#a33b3b' }}
                        >
                          إزالة الصورة
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="admin-field">
                  <label htmlFor="art-excerpt">مقتطف قصير</label>
                  <textarea
                    id="art-excerpt"
                    rows={2}
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="art-content">
                    نص المقال * (استخدم ## للعناوين الفرعية)
                  </label>
                  <textarea
                    id="art-content"
                    rows={8}
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="admin-form__checks">
                  <label className="admin-check">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) =>
                        setFormData({ ...formData, published: e.target.checked })
                      }
                    />
                    <span>منشور للعامة</span>
                  </label>

                  <label className="admin-check">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) =>
                        setFormData({ ...formData, featured: e.target.checked })
                      }
                    />
                    <span>مقال مختار (Featured)</span>
                  </label>
                </div>

                <div className="admin-form__actions">
                  <button type="submit" className="btn-primary">
                    {editingId ? 'حفظ التعديلات' : 'نشر المقال'}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            )}

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>العنوان</th>
                    <th>التصنيف</th>
                    <th>التاريخ</th>
                    <th>الحالة</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((art) => {
                    const cat = categories.find((c) => c.id === art.categoryId);
                    return (
                      <tr key={art.id}>
                        <td className="admin-table__title">
                          <Link
                            to={`/articles/${art.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--border-light)' }}
                          >
                            {art.title}
                          </Link>
                        </td>
                        <td>{cat ? cat.name : '—'}</td>
                        <td>{art.date}</td>
                        <td>
                          <span
                            className={`admin-status ${
                              art.published
                                ? 'admin-status--pub'
                                : 'admin-status--draft'
                            }`}
                          >
                            {art.published ? 'منشور' : 'مسودة'}
                          </span>
                        </td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              type="button"
                              title={art.featured ? 'إزالة من المختارات' : 'تعيين كمقال مختار'}
                              onClick={() => toggleFeatured(art.id)}
                              className={`admin-icon-btn ${
                                art.featured ? 'admin-icon-btn--active' : ''
                              }`}
                            >
                              <Star
                                size={16}
                                fill={art.featured ? 'currentColor' : 'none'}
                              />
                            </button>
                            <button
                              type="button"
                              title={art.published ? 'إلغاء النشر' : 'نشر'}
                              onClick={() => togglePublish(art.id)}
                              className="admin-icon-btn"
                            >
                              {art.published ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                            <button
                              type="button"
                              title="تعديل"
                              onClick={() => openEditForm(art)}
                              className="admin-icon-btn"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button
                              type="button"
                              title="حذف"
                              onClick={() => deleteArticle(art.id)}
                              className="admin-icon-btn admin-icon-btn--danger"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="admin-section">
            <div className="admin-section__header">
              <h2>المقالات المفضلة / المختارة</h2>
            </div>

            {articles.filter((a) => a.featured).length > 0 ? (
              <div className="admin-cat-list">
                {articles
                  .filter((a) => a.featured)
                  .map((art) => (
                    <div key={art.id} className="admin-cat-item">
                      <div>
                        <h3>{art.title}</h3>
                        <p>{art.excerpt}</p>
                      </div>
                      <button
                        type="button"
                        className="admin-icon-btn admin-icon-btn--active"
                        title="إزالة من المفضلة"
                        onClick={() => toggleFeatured(art.id)}
                      >
                        <Star size={18} fill="currentColor" />
                      </button>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">لا توجد مقالات في المفضلة بعد</p>
                <p className="empty-state__desc">
                  اضغط على أيقونة النجمة بجانب أي مقال لإضافته إلى قائمة المفضلة.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="admin-section">
            <div className="admin-section__header">
              <h2>إدارة التصنيفات</h2>
            </div>

            <form className="admin-cat-form" onSubmit={handleAddCategory}>
              <input
                type="text"
                placeholder="اسم التصنيف الجديد..."
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="وصف مختصر للتصنيف..."
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
              />
              <button type="submit" className="btn-primary">
                <FolderPlus size={16} aria-hidden="true" />
                <span>إضافة تصنيف</span>
              </button>
            </form>

            <div className="admin-cat-list">
              {categories.map((cat) => (
                <div key={cat.id} className="admin-cat-item">
                  <div>
                    <h3>{cat.name}</h3>
                    <p>{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    title="حذف التصنيف"
                    onClick={() => deleteCategory(cat.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
