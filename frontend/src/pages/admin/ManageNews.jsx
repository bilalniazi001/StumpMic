import React from 'react';
import { Plus, Search, FileText, Edit2, Trash2 } from 'lucide-react';

const ManageNews = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary">News & Editorial</h1>
          <p className="text-gray-500 text-sm">Publish and manage articles, reports, and analysis.</p>
        </div>
        <button className="bg-purple-600 text-white font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-100">
          <Plus size={20} /> Write Article
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 flex items-center gap-4">
           <div className="flex-grow relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" placeholder="Search articles by title or author..." className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:border-primary transition-all" />
           </div>
        </div>

        <div className="overflow-x-auto border-t border-gray-50">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-black text-gray-400">
                <th className="px-6 py-4">Article Title</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3].map((n) => (
                <tr key={n} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center"><FileText size={16} /></div>
                       <span className="font-bold text-gray-800 line-clamp-1">The evolution of T20 bowling...</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">Haris Niazi</td>
                  <td className="px-6 py-4 text-sm text-gray-400">12 Mar, 2026</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Published</span>
                  </td>
                  <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center justify-end gap-2 text-gray-400">
                       <button className="p-2 hover:bg-gray-100 rounded-lg hover:text-primary"><Edit2 size={16} /></button>
                       <button className="p-2 hover:bg-gray-100 rounded-lg hover:text-red-500"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageNews;
