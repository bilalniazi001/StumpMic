import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Loader2 } from 'lucide-react';
import adminService from '../../services/adminService';
import api from '../../services/api';

const ManageMatches = () => {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    team1_id: '',
    team2_id: '',
    format: 'ODI',
    venue: '',
    status: 'Upcoming',
    match_date: '',
    series_name: '',
    result: '',
    external_id: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch matches and teams
      const matchesRes = await api.get('/matches');
      const teamsRes = await api.get('/teams');
      setMatches(matchesRes.data.data || []);
      setTeams(teamsRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await adminService.updateMatch(editingId, formData);
      } else {
        await adminService.createMatch(formData);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Error saving match');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete match?')) {
      try {
        await adminService.deleteMatch(id);
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Error deleting match');
      }
    }
  };

  const openModal = (match = null) => {
    if (match) {
      setEditingId(match.id);
      setFormData({
        team1_id: match.team1_id,
        team2_id: match.team2_id,
        format: match.format,
        venue: match.venue,
        status: match.status,
        match_date: match.match_date ? match.match_date.split('T')[0] : '',
        series_name: match.series_name || '',
        result: match.result || '',
        external_id: match.external_id || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        team1_id: '', team2_id: '', format: 'ODI', venue: '', status: 'Upcoming', match_date: '', series_name: '', result: '', external_id: ''
      });
    }
    setShowModal(true);
  };

  const getTeamName = (id) => {
    const team = teams.find(t => t.id === id);
    return team ? team.name : 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-primary">Manage Matches</h1>
        <button onClick={() => openModal()} className="bg-secondary text-primary px-4 py-2 rounded font-bold flex items-center gap-2">
          <Plus size={16} /> Add Match
        </button>
      </div>

      <div className="bg-white rounded border overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Teams</th>
              <th className="p-3">Format</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Series</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="p-4 text-center"><Loader2 className="animate-spin mx-auto" /></td></tr>
            ) : (
              matches.map((m) => (
                <tr key={m.id} className="border-t">
                  <td className="p-3 font-bold">{getTeamName(m.team1_id)} vs {getTeamName(m.team2_id)}</td>
                  <td className="p-3">{m.format}</td>
                  <td className="p-3">{m.status}</td>
                  <td className="p-3">{new Date(m.match_date).toLocaleDateString()}</td>
                  <td className="p-3">{m.series_name || '-'}</td>
                  <td className="p-3 text-right flex justify-end gap-2">
                    <button onClick={() => openModal(m)} className="text-blue-500"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(m.id)} className="text-red-500"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Match' : 'New Match'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Team 1</label>
                  <select name="team1_id" value={formData.team1_id} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Team 2</label>
                  <select name="team2_id" value={formData.team2_id} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Format</label>
                  <select name="format" value={formData.format} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="ODI">ODI</option>
                    <option value="Test">Test</option>
                    <option value="T20">T20</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleChange} required className="w-full border p-2 rounded">
                    <option value="Upcoming">Upcoming</option>
                    <option value="Live">Live</option>
                    <option value="Completed">Completed</option>
                    <option value="Abandoned">Abandoned</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Match Date</label>
                <input type="date" name="match_date" value={formData.match_date} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Venue</label>
                <input type="text" name="venue" value={formData.venue} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Series Name</label>
                <input type="text" name="series_name" value={formData.series_name} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Result</label>
                <input type="text" name="result" value={formData.result} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">External ID</label>
                <input type="text" name="external_id" value={formData.external_id} onChange={handleChange} className="w-full border p-2 rounded" />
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

export default ManageMatches;
