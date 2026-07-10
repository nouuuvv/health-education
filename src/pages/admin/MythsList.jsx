import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mythsService } from '../../services/myths.service';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';

const MythsList = () => {
  const [myths, setMyths] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMyths = async () => {
    setIsLoading(true);
    try {
      const data = await mythsService.getMyths();
      setMyths(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyths();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await mythsService.deleteMyth(id);
        setMyths(myths.filter(m => m.id !== id));
      } catch (err) {
        alert('Failed to delete entry: ' + err.message);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Myth vs Fact</h1>
          <p className="text-slate-400">Manage health misconceptions.</p>
        </div>
        <Link 
          to="/admin/myths/new"
          className="flex items-center space-x-2 bg-wellness-green hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>New Entry</span>
        </Link>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/50 text-slate-300">
              <tr>
                <th className="px-6 py-4 font-medium">Myth</th>
                <th className="px-6 py-4 font-medium">Fact</th>
                <th className="px-6 py-4 font-medium">Created At</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-wellness-green" />
                    <p>Loading entries...</p>
                  </td>
                </tr>
              ) : myths.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                    <p>No entries found. Create your first Myth vs Fact!</p>
                  </td>
                </tr>
              ) : (
                myths.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/80 transition-colors group">
                    <td className="px-6 py-4 max-w-xs">
                      <p className="font-semibold text-white">{item.myth}</p>
                    </td>
                    <td className="px-6 py-4 max-w-sm">
                      <p className="text-slate-400">{item.fact}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-400 whitespace-nowrap">
                      {formatDate(item.created_at)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={`/admin/myths/${item.id}/edit`}
                          className="p-2 text-slate-400 hover:text-wellness-green hover:bg-wellness-green/10 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MythsList;
