import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { topicsService } from '../services/topics.service';

const TopicPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchTopic = async () => {
      try {
        const topicData = await topicsService.getTopicBySlug(slug);
        setData(topicData);
      } catch (error) {
        console.error('Failed to load topic:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTopic();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 text-white">
        <LucideIcons.Loader2 className="w-10 h-10 animate-spin text-wellness-cyan" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 text-white flex-col">
        <h2 className="text-3xl font-bold mb-4">Topic not found.</h2>
        <button 
          onClick={() => navigate('/#topics')} 
          className="text-wellness-cyan hover:underline"
        >
          Return Home
        </button>
      </div>
    );
  }

  const IconComponent = LucideIcons[data.icon] || LucideIcons.FileText;

  // Since we don't have static colors in the DB for the glowing effect, 
  // we can randomly assign one or stick to a default wellness theme.
  const glow = 'from-wellness-green to-wellness-cyan';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-screen text-white"
    >
      <button 
        onClick={() => navigate('/#topics')} 
        className="flex items-center gap-2 mb-10 text-gray-400 hover:text-wellness-green transition-colors font-medium border-0 bg-transparent"
      >
        <LucideIcons.ArrowLeft size={20} />
        Back to Topics
      </button>

      <div className="glassmorphism p-6 md:p-12 relative overflow-hidden rounded-3xl">
        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${glow} opacity-10 rounded-full blur-[80px] pointer-events-none`}></div>
        
        {/* Render Image or Placeholder Above Content */}
        <div className="w-full h-64 md:h-96 mb-8 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/50 flex items-center justify-center relative shadow-xl">
          {data.image_url ? (
            <img 
              src={data.image_url} 
              alt={data.title} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center text-slate-500">
              <LucideIcons.Image size={64} className="mb-4 opacity-50" />
              <p>No image available</p>
            </div>
          )}
        </div>

        <div className="flex items-center mb-6 space-x-4">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-white/5 border border-white/10 text-wellness-cyan shadow-lg">
            <IconComponent size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{data.title}</h1>
        </div>
        
        <div className="w-20 h-1 bg-gradient-to-r from-wellness-green to-wellness-cyan rounded-full mb-8"></div>
        
        {/* Content Formatting: preserving line breaks */}
        <div className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl whitespace-pre-wrap">
          {data.content}
        </div>
      </div>
    </motion.div>
  );
};

export default TopicPage;
