import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { topicsService } from '../../services/topics.service';

const TopicExplorer = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await topicsService.getTopics();
        setTopics(data);
      } catch (error) {
        console.error('Failed to fetch topics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopics();
  }, []);

  // Helper to dynamically render a Lucide icon by string name
  const renderIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName] || LucideIcons.FileText;
    return <IconComponent size={40} className="drop-shadow-[0_0_10px_currentColor]" />;
  };

  // Helper for generating random glowing colors if none is set
  const getColors = (index) => {
    const colors = [
      'text-purple-400', 'text-red-400', 'text-blue-400', 
      'text-orange-400', 'text-cyan-400', 'text-green-400'
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="topics" className="w-full min-h-screen py-20 px-6 max-w-6xl mx-auto flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Explore Key Areas</h2>
        <p className="text-gray-400">Discover insights across vital health domains.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-10">
            <LucideIcons.Loader2 className="w-10 h-10 animate-spin text-wellness-cyan" />
          </div>
        ) : topics.length === 0 ? (
          <div className="col-span-full text-center text-gray-400">
            No topics published yet.
          </div>
        ) : (
          topics.map((topic, i) => {
            const colorClass = getColors(i);
            return (
              <motion.div
                key={topic.id}
                onClick={() => navigate(`/topic/${topic.slug}`)}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glassmorphism p-8 flex flex-col items-center justify-center cursor-pointer group hover:border-wellness-cyan/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] h-full text-center"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`mb-6 p-4 rounded-full bg-white/5 border border-white/10 ${colorClass} group-hover:bg-white/10 transition-colors`}
                >
                  {renderIcon(topic.icon)}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-2">{topic.short_description}</p>
                <p className="text-xs text-wellness-cyan mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Read More &rarr;
                </p>
              </motion.div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default TopicExplorer;
