import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader2, Trophy } from 'lucide-react';
import adminService from '../../services/adminService';
import api from '../../services/api';

const ManageRankings = () => {
  const [rankings, setRankings] = useState([]);
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    player_id: '', team_id: '', format: 'ODI', type: 'Batting', rating: '', rank: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rankingsRes, playersRes, teamsRes] = await Promise.all([
        api.get('/rankings'), // We'll assume admin can see all
        api.get('/players'),
        api.get('/teams')
      ]);
      setRankings(rankingsRes.data.data || []);
      setPlayers(playersRes.data.data || []);
      setTeams(teamsRes.data.data || []);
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
      const data = { ...formData };
      if (!data.player_id) data.player_id = null;
      if (!data.team_id) data.team_id = null;
      
      if (editingId) {
        await adminService.updateRanking(editingId, data);
      } else {
        await adminService.createRanking(data);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving ranking');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete ranking?')) {
      try {
        await adminService.deleteRanking(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting ranking');
      }
    }
  };

  const openModal = (ranking = null) => {
    if (ranking) {
      setEditingId(ranking.id);
      setFormData({
        player_id: ranking.player_id || '',
        team_id: ranking.team_id || '',
        format: ranking.format || 'ODI',
        type: ranking.type || 'Batting',
        rating: ranking.rating || '',
        rank: ranking.rank || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        player_id: '', team_id: '', format: 'ODI', type: 'Batting', rating: '', rank: ''
      });
    }
    setShowModal(true);
  };

  const getEntityName = (ranking) => {
    if (ranking.type === 'Team') {
      const team = teams.find(t => t.id === ranking.team_id);
      return team ? team.name : 'Unknown Team';
    } else {
      const player = players.find(p => p.id === ranking.player_id);
      return player ? player.name : 'Unknown Player';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary">Manage Rankings</h1>
          <p className="text-gray-500 text-sm">Update ICC Rankings for Teams and Players.</p>
        </div>
        <button onClick={() => openModal()} className="bg-primary text-white font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-900 transition-all shadow-lg shadow-blue-100">
          <Plus size={20} /> Add Ranking
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto border-t border-gray-50">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest font-black text-gray-400">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Entity</th>
                <th className="px-6 py-4">Format</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-primary" /></td></tr>
              ) : (
                rankings.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-gray-800">#{r.rank}</td>
                    <td className="px-6 py-4 font-medium text-primary">{getEntityName(r)}</td>
                    <td className="px-6 py-4 text-sm">{r.format}</td>
                    <td className="px-6 py-4 text-sm">{r.type}</td>
                    <td className="px-6 py-4 text-sm font-bold">{r.rating}</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => openModal(r)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-primary"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(r.id)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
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
          <div className="bg-white rounded p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Ranking' : 'New Ranking'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Type</label>
                  <select name="type" value={formData.type} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="Team">Team</option>
                    <option value="Batting">Batting</option>
                    <option value="Bowling">Bowling</option>
                    <option value="All-Rounder">All-Rounder</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Format</label>
                  <select name="format" value={formData.format} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="Test">Test</option>
                    <option value="ODI">ODI</option>
                    <option value="T20">T20</option>
                  </select>
                </div>
              </div>

              {formData.type === 'Team' ? (
                <div>
                  <label className="block text-xs font-bold mb-1">Team</label>
                  <select name="team_id" value={formData.team_id} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold mb-1">Player</label>
                  <select name="player_id" value={formData.player_id} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="">Select Player</option>
                    {players.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Rank</label>
                  <input type="number" name="rank" value={formData.rank} onChange={handleChange} required min="1" className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Rating</label>
                  <input type="number" name="rating" value={formData.rating} onChange={handleChange} required min="0" className="w-full border p-2 rounded" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRankings;
