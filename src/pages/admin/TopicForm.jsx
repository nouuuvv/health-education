import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { topicsService } from '../../services/topics.service';
import { storageService } from '../../services/storage.service';
import { ArrowLeft, Save, Loader2, Image as ImageIcon, UploadCloud, X } from 'lucide-react';

const TopicForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const fileInputRef = useRef(null);

  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    short_description: '',
    content: '',
    image_url: '',
    icon: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [originalImageUrl, setOriginalImageUrl] = useState('');

  useEffect(() => {
    if (isEditing) {
      const fetchTopic = async () => {
        try {
          const data = await topicsService.getTopicById(id);
          setFormData({
            title: data.title,
            slug: data.slug,
            short_description: data.short_description,
            content: data.content,
            image_url: data.image_url || '',
            icon: data.icon || ''
          });
          setImagePreview(data.image_url || '');
          setOriginalImageUrl(data.image_url || '');
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      };
      fetchTopic();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Auto-generate slug from title if we are not editing
    if (name === 'title' && !isEditing) {
      const generatedSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setFormData(prev => ({ ...prev, slug: generatedSlug }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate size (e.g., max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setError('Image size must be less than 2MB');
      return;
    }

    // Validate type
    if (!file.type.startsWith('image/')) {
      setError('File must be an image');
      return;
    }

    setError(null);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('');
    setFormData(prev => ({ ...prev, image_url: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      let finalImageUrl = formData.image_url;

      // Handle image upload if a new file is selected
      if (imageFile) {
        finalImageUrl = await storageService.uploadImage(imageFile);
        
        // Delete original image if it exists and it's being replaced
        if (isEditing && originalImageUrl && originalImageUrl !== finalImageUrl) {
          await storageService.deleteImage(originalImageUrl);
        }
      } else if (isEditing && originalImageUrl && !imagePreview) {
        // If the user removed the image without uploading a new one, delete the original
        await storageService.deleteImage(originalImageUrl);
        finalImageUrl = '';
      }

      const updatedData = { ...formData, image_url: finalImageUrl };

      if (isEditing) {
        await topicsService.updateTopic(id, updatedData);
      } else {
        await topicsService.createTopic(updatedData);
      }
      navigate('/admin/topics');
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
          to="/admin/topics"
          className="p-2 bg-slate-800/50 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">
            {isEditing ? 'Edit Topic' : 'Create New Topic'}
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
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Title *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors"
                placeholder="e.g. Benefits of Meditation"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Slug *
              </label>
              <input
                type="text"
                name="slug"
                required
                value={formData.slug}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors"
                placeholder="e.g. benefits-of-meditation"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Short Description *
            </label>
            <textarea
              name="short_description"
              required
              rows="2"
              value={formData.short_description}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors resize-none"
              placeholder="A brief summary of the topic..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Content *
            </label>
            <textarea
              name="content"
              required
              rows="10"
              value={formData.content}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 focus:border-wellness-green transition-colors resize-y"
              placeholder="Write the full content here..."
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Image Upload (Max 2MB)
              </label>
              
              {!imagePreview ? (
                <div 
                  className="border-2 border-dashed border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 bg-slate-900/30 hover:bg-slate-900/50 cursor-pointer transition-colors relative"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadCloud className="w-8 h-8 mb-2 text-wellness-cyan" />
                  <p className="text-sm font-medium text-slate-300">Click to upload image</p>
                  <p className="text-xs mt-1">JPEG, PNG, GIF</p>
                </div>
              ) : (
                <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-900/50 group h-32">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      title="Remove Image"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Icon (Optional)
              </label>
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-wellness-green/50 transition-colors"
                placeholder="Lucide icon name (e.g. Heart)"
              />
            </div>
          </div>

        </div>

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin/topics')}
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
            <span>{isSaving ? 'Saving...' : 'Save Topic'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TopicForm;
