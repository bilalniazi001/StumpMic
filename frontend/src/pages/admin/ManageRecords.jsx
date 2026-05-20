import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';
import adminService from '../../services/adminService';
import api from '../../services/api';

const ManageRecords = () => {
  const [records, setRecords] = useState([]);
  const [h2h, setH2h] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Record Form Modal State
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [recordFormData, setRecordFormData] = useState({
    title: '', format: 'Test', category: 'Most Runs', player_name: '', value: ''
  });
  const [editingRecordId, setEditingRecordId] = useState(null);

  // H2H Form Modal State
  const [showH2hModal, setShowH2hModal] = useState(false);
  const [h2hFormData, setH2hFormData] = useState({
    team1_id: '', team2_id: '', played: 0, team1_wins: 0, team2_wins: 0, draws: 0
  });
  const [editingH2hId, setEditingH2hId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [recordsRes, h2hRes, teamsRes] = await Promise.all([
        api.get('/admin/records'), // custom admin route
        api.get('/admin/records/h2h'), // custom admin route
        api.get('/teams')
      ]);
      setRecords(recordsRes.data.data || []);
      setH2h(h2hRes.data.data || []);
      setTeams(teamsRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- Record Handlers ---

  const handleRecordChange = (e) => {
    const { name, value } = e.target;
    setRecordFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRecordSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRecordId) {
        await adminService.updateRecord(editingRecordId, recordFormData);
      } else {
        await adminService.createRecord(recordFormData);
      }
      setShowRecordModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving record');
    }
  };

  const handleRecordDelete = async (id) => {
    if (window.confirm('Delete record?')) {
      try {
        await adminService.deleteRecord(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting record');
      }
    }
  };

  const openRecordModal = (record = null) => {
    if (record) {
      setEditingRecordId(record.id);
      setRecordFormData({
        title: record.title || '',
        format: record.format || 'Test',
        category: record.category || 'Most Runs',
        player_name: record.player_name || '',
        value: record.value || ''
      });
    } else {
      setEditingRecordId(null);
      setRecordFormData({
        title: '', format: 'Test', category: 'Most Runs', player_name: '', value: ''
      });
    }
    setShowRecordModal(true);
  };

  // --- H2H Handlers ---

  const handleH2hChange = (e) => {
    const { name, value } = e.target;
    setH2hFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleH2hSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingH2hId) {
        await adminService.updateHeadToHead(editingH2hId, h2hFormData);
      } else {
        await adminService.createHeadToHead(h2hFormData);
      }
      setShowH2hModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving Head-to-Head record');
    }
  };

  const handleH2hDelete = async (id) => {
    if (window.confirm('Delete Head-to-Head record?')) {
      try {
        await adminService.deleteHeadToHead(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting Head-to-Head record');
      }
    }
  };

  const openH2hModal = (h2hItem = null) => {
    if (h2hItem) {
      setEditingH2hId(h2hItem.id);
      setH2hFormData({
        team1_id: h2hItem.team1_id || '',
        team2_id: h2hItem.team2_id || '',
        played: h2hItem.played || 0,
        team1_wins: h2hItem.team1_wins || 0,
        team2_wins: h2hItem.team2_wins || 0,
        draws: h2hItem.draws || 0
      });
    } else {
      setEditingH2hId(null);
      setH2hFormData({
        team1_id: '', team2_id: '', played: 0, team1_wins: 0, team2_wins: 0, draws: 0
      });
    }
    setShowH2hModal(true);
  };

  const getTeamName = (id) => {
    const team = teams.find(t => t.id === id);
    return team ? team.name : 'Unknown';
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-black text-primary mb-2">Stats & Records</h1>
        <p className="text-gray-500 text-sm">Manage Cricket Records and Team Head-to-Head statistics.</p>
      </div>

      {/* --- Records Section --- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Cricket Records</h2>
          <button onClick={() => openRecordModal()} className="bg-primary text-white font-bold px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-900 transition-all text-sm">
            <Plus size={16} /> Add Record
          </button>
        </div>

        <div className="bg-white rounded border overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-black text-gray-400">
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Format</th>
                <th className="px-4 py-3">Player</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></td></tr>
              ) : (
                records.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-bold text-sm text-gray-800">{r.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.category}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.format}</td>
                    <td className="px-4 py-3 text-sm font-medium text-primary">{r.player_name}</td>
                    <td className="px-4 py-3 text-sm font-black">{r.value}</td>
                    <td className="px-4 py-3 text-right flex justify-end gap-2">
                      <button onClick={() => openRecordModal(r)} className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-primary"><Edit2 size={14} /></button>
                      <button onClick={() => handleRecordDelete(r.id)} className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Head-to-Head Section --- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Team Head-to-Head</h2>
          <button onClick={() => openH2hModal()} className="bg-emerald-600 text-white font-bold px-4 py-2 rounded flex items-center gap-2 hover:bg-emerald-700 transition-all text-sm">
            <Plus size={16} /> Add H2H
          </button>
        </div>

        <div className="bg-white rounded border overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-black text-gray-400">
                <th className="px-4 py-3">Teams</th>
                <th className="px-4 py-3 text-center">Played</th>
                <th className="px-4 py-3 text-center">Team 1 Wins</th>
                <th className="px-4 py-3 text-center">Team 2 Wins</th>
                <th className="px-4 py-3 text-center">Draws</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></td></tr>
              ) : (
                h2h.map((h) => (
                  <tr key={h.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-bold text-sm text-gray-800">
                      {getTeamName(h.team1_id)} vs {getTeamName(h.team2_id)}
                    </td>
                    <td className="px-4 py-3 text-sm text-center font-bold">{h.played}</td>
                    <td className="px-4 py-3 text-sm text-center text-emerald-600 font-bold">{h.team1_wins}</td>
                    <td className="px-4 py-3 text-sm text-center text-red-600 font-bold">{h.team2_wins}</td>
                    <td className="px-4 py-3 text-sm text-center font-bold text-gray-400">{h.draws}</td>
                    <td className="px-4 py-3 text-right flex justify-end gap-2">
                      <button onClick={() => openH2hModal(h)} className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-primary"><Edit2 size={14} /></button>
                      <button onClick={() => handleH2hDelete(h.id)} className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Record Modal --- */}
      {showRecordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingRecordId ? 'Edit Record' : 'New Record'}</h2>
            <form onSubmit={handleRecordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Title (e.g. Most Runs in ODIs)</label>
                <input type="text" name="title" value={recordFormData.title} onChange={handleRecordChange} required className="w-full border p-2 rounded text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Format</label>
                  <select name="format" value={recordFormData.format} onChange={handleRecordChange} required className="w-full border p-2 rounded text-sm">
                    <option value="Test">Test</option>
                    <option value="ODI">ODI</option>
                    <option value="T20">T20</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Category</label>
                  <select name="category" value={recordFormData.category} onChange={handleRecordChange} required className="w-full border p-2 rounded text-sm">
                    <option value="Most Runs">Most Runs</option>
                    <option value="Most Wickets">Most Wickets</option>
                    <option value="Highest Score">Highest Score</option>
                    <option value="Best Bowling">Best Bowling</option>
                    <option value="Most Centuries">Most Centuries</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Player Name</label>
                <input type="text" name="player_name" value={recordFormData.player_name} onChange={handleRecordChange} required className="w-full border p-2 rounded text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Value (e.g. 18426)</label>
                <input type="text" name="value" value={recordFormData.value} onChange={handleRecordChange} required className="w-full border p-2 rounded text-sm" />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setShowRecordModal(false)} className="px-4 py-2 border rounded text-sm">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded font-bold text-sm">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- H2H Modal --- */}
      {showH2hModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingH2hId ? 'Edit H2H' : 'New H2H'}</h2>
            <form onSubmit={handleH2hSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Team 1</label>
                  <select name="team1_id" value={h2hFormData.team1_id} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Team 2</label>
                  <select name="team2_id" value={h2hFormData.team2_id} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Matches Played</label>
                <input type="number" name="played" value={h2hFormData.played} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Team 1 Wins</label>
                  <input type="number" name="team1_wins" value={h2hFormData.team1_wins} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Team 2 Wins</label>
                  <input type="number" name="team2_wins" value={h2hFormData.team2_wins} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Draws</label>
                  <input type="number" name="draws" value={h2hFormData.draws} onChange={handleH2hChange} required className="w-full border p-2 rounded text-sm" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setShowH2hModal(false)} className="px-4 py-2 border rounded text-sm">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded font-bold text-sm">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRecords;
