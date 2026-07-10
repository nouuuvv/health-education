import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { topicsService } from '../../services/topics.service';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

const TopicsList = () => {
  const [topics, setTopics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTopics = async () => {
    setIsLoading(true);
    try {
      const data = await topicsService.getTopics();
      setTopics(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this topic?')) {
      try {
        await topicsService.deleteTopic(id);
        setTopics(topics.filter(topic => topic.id !== id));
      } catch (err) {
        alert('Failed to delete topic: ' + err.message);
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
          <h1 className="text-3xl font-bold text-white mb-2">Topics</h1>
          <p className="text-slate-400">Manage your health education content.</p>
        </div>
        <Link 
          to="/admin/topics/new"
          className="flex items-center space-x-2 bg-wellness-green hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>New Topic</span>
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
                <th className="px-6 py-4 font-medium">Image</th>
                <th className="px-6 py-4 font-medium">Title & Slug</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Created At</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-wellness-green" />
                    <p>Loading topics...</p>
                  </td>
                </tr>
              ) : topics.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                    <p>No topics found. Create your first topic!</p>
                  </td>
                </tr>
              ) : (
                topics.map((topic) => (
                  <tr key={topic.id} className="hover:bg-slate-800/80 transition-colors group">
                    <td className="px-6 py-4">
                      {topic.image_url ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-700">
                          <img 
                            src={topic.image_url} 
                            alt={topic.title} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-slate-700/50 border border-slate-600 flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-slate-400" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-white">{topic.title}</p>
                      <p className="text-xs text-wellness-cyan mt-1">/{topic.slug}</p>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <p className="text-slate-400 truncate">{topic.short_description}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {formatDate(topic.created_at)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={`/admin/topics/${topic.id}/edit`}
                          className="p-2 text-slate-400 hover:text-wellness-green hover:bg-wellness-green/10 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button 
                          onClick={() => handleDelete(topic.id)}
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

export default TopicsList;
