import React, { useState, useEffect } from 'react';
import { Plus, Search, FileText, Edit2, Trash2, Loader2 } from 'lucide-react';
import adminService from '../../services/adminService';
import api from '../../services/api';

const ManageNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '', content: '', category: 'News', status: 'Draft', image_url: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/news');
      setNews(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminService.updateNews(editingId, formData);
      } else {
        await adminService.createNews(formData);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving news');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete article?')) {
      try {
        await adminService.deleteNews(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting article');
      }
    }
  };

  const openModal = (article = null) => {
    if (article) {
      setEditingId(article.id);
      setFormData({
        title: article.title || '',
        content: article.content || '',
        category: article.category || 'News',
        status: article.status || 'Draft',
        image_url: article.image_url || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '', content: '', category: 'News', status: 'Draft', image_url: ''
      });
    }
    setShowModal(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary">News & Editorial</h1>
          <p className="text-gray-500 text-sm">Publish and manage articles, reports, and analysis.</p>
        </div>
        <button onClick={() => openModal()} className="bg-purple-600 text-white font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-100">
          <Plus size={20} /> Write Article
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto border-t border-gray-50">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-black text-gray-400">
                <th className="px-6 py-4">Article Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></td></tr>
              ) : (
                news.map((n) => (
                  <tr key={n.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center"><FileText size={16} /></div>
                        <span className="font-bold text-gray-800 line-clamp-1">{n.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">{n.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-400">{new Date(n.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${n.status === 'Published' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>{n.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => openModal(n)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-primary"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(n.id)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Article' : 'New Article'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Category</label>
                  <select name="category" value={formData.category} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="News">News</option>
                    <option value="Interviews">Interviews</option>
                    <option value="Analysis">Analysis</option>
                    <option value="Videos">Videos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Image URL</label>
                <input type="text" name="image_url" value={formData.image_url} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Content</label>
                <textarea name="content" value={formData.content} onChange={handleChange} required rows="8" className="w-full border p-2 rounded"></textarea>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageNews;
