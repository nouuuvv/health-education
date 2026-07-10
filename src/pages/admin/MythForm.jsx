import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { mythsService } from '../../services/myths.service';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

const MythForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    myth: '',
    fact: ''
  });

  useEffect(() => {
    if (isEditing) {
      const fetchMyth = async () => {
        try {
          const data = await mythsService.getMythById(id);
          setFormData({
            myth: data.myth || '',
            fact: data.fact || ''
          });
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      };
      fetchMyth();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      if (isEditing) {
        await mythsService.updateMyth(id, formData);
      } else {
        await mythsService.createMyth(formData);
      }
      navigate('/admin/myths');
    } catch (err) {
      setError(err.message);
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-wellness-green" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link 
          to="/admin/myths"
          className="p-2 bg-slate-800/50 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">
            {isEditing ? 'Edit Myth vs Fact' : 'Create New Myth vs Fact'}
          </h1>
          <p className="text-slate-400">Fill in the details below.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-lg space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Myth *
            </label>
            <textarea
              name="myth"
              required
              rows="3"
              value={formData.myth}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors resize-y"
              placeholder="State the misconception..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Fact *
            </label>
            <textarea
              name="fact"
              required
              rows="4"
              value={formData.fact}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors resize-y"
              placeholder="State the truth and explanation..."
            ></textarea>
          </div>

        </div>

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin/myths')}
            className="px-6 py-3 rounded-lg text-slate-300 hover:text-white font-medium mr-4 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center space-x-2 bg-wellness-green hover:bg-emerald-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {isSaving ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            <span>{isSaving ? 'Saving...' : 'Save Entry'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default MythForm;
