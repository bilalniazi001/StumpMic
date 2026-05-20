import React, { useState, useEffect } from 'react';
import { Plus, Search, User, Edit2, Trash2, Loader2 } from 'lucide-react';
import adminService from '../../services/adminService';
import api from '../../services/api';

const ManagePlayers = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', team_id: '', role: 'Batsman', batting_style: '', bowling_style: '', 
    photo_url: '', dob: '', is_odi_capped: false, is_t20_capped: false, 
    is_test_capped: false, is_retired: false, biography: '', achievements: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const playersRes = await api.get('/players');
      const teamsRes = await api.get('/teams');
      setPlayers(playersRes.data.data || []);
      setTeams(teamsRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminService.updatePlayer(editingId, formData);
      } else {
        await adminService.createPlayer(formData);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving player');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete player?')) {
      try {
        await adminService.deletePlayer(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting player');
      }
    }
  };

  const openModal = (player = null) => {
    if (player) {
      setEditingId(player.id);
      setFormData({
        name: player.name || '',
        team_id: player.team_id || '',
        role: player.role || 'Batsman',
        batting_style: player.batting_style || '',
        bowling_style: player.bowling_style || '',
        photo_url: player.photo_url || '',
        dob: player.dob || '',
        is_odi_capped: !!player.is_odi_capped,
        is_t20_capped: !!player.is_t20_capped,
        is_test_capped: !!player.is_test_capped,
        is_retired: !!player.is_retired,
        biography: player.biography || '',
        achievements: player.achievements || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '', team_id: '', role: 'Batsman', batting_style: '', bowling_style: '', 
        photo_url: '', dob: '', is_odi_capped: false, is_t20_capped: false, 
        is_test_capped: false, is_retired: false, biography: '', achievements: ''
      });
    }
    setShowModal(true);
  };

  const getTeamName = (id) => {
    const team = teams.find(t => t.id === id);
    return team ? team.name : 'Unknown';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary">Player Database</h1>
          <p className="text-gray-500 text-sm">Manage cricketer profiles and statistics.</p>
        </div>
        <button onClick={() => openModal()} className="bg-primary text-white font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-900 transition-all shadow-lg shadow-blue-100">
          <Plus size={20} /> Add Player
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {loading ? (
             <div className="col-span-full flex justify-center p-8"><Loader2 className="animate-spin text-primary" size={32}/></div>
          ) : (
            players.map((p) => (
              <div key={p.id} className="p-4 bg-gray-50/50 rounded-2xl border border-gray-50 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  {p.photo_url ? (
                    <img src={p.photo_url} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
                  ) : (
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-300"><User size={20} /></div>
                  )}
                  <div>
                    <h3 className="font-bold text-sm text-gray-800">{p.name}</h3>
                    <p className="text-[10px] text-gray-400 uppercase font-black">{getTeamName(p.team_id)} • {p.role}</p>
                  </div>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openModal(p)} className="p-2 text-gray-400 hover:text-primary"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Player' : 'New Player'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Team</label>
                  <select name="team_id" value={formData.team_id} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Role</label>
                  <select name="role" value={formData.role} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="Batsman">Batsman</option>
                    <option value="Bowler">Bowler</option>
                    <option value="All-rounder">All-rounder</option>
                    <option value="Wicketkeeper">Wicketkeeper</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Date of Birth</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Batting Style</label>
                  <input type="text" name="batting_style" value={formData.batting_style} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Bowling Style</label>
                  <input type="text" name="bowling_style" value={formData.bowling_style} onChange={handleChange} className="w-full border p-2 rounded" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Photo URL</label>
                <input type="text" name="photo_url" value={formData.photo_url} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_odi_capped" checked={formData.is_odi_capped} onChange={handleChange} /> ODI Capped</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_t20_capped" checked={formData.is_t20_capped} onChange={handleChange} /> T20 Capped</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_test_capped" checked={formData.is_test_capped} onChange={handleChange} /> Test Capped</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_retired" checked={formData.is_retired} onChange={handleChange} /> Retired</label>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Biography</label>
                <textarea name="biography" value={formData.biography} onChange={handleChange} rows="3" className="w-full border p-2 rounded"></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Achievements</label>
                <textarea name="achievements" value={formData.achievements} onChange={handleChange} rows="2" className="w-full border p-2 rounded"></textarea>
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

export default ManagePlayers;
