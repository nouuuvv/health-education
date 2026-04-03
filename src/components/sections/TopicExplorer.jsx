import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Apple, Moon, Dumbbell, Droplets, ShieldPlus } from 'lucide-react';

const topics = [
  { id: 'mental-health', title: 'Mental Health', icon: Brain, color: 'text-purple-400' },
  { id: 'nutrition', title: 'Nutrition', icon: Apple, color: 'text-red-400' },
  { id: 'sleep', title: 'Sleep', icon: Moon, color: 'text-blue-400' },
  { id: 'exercise', title: 'Exercise', icon: Dumbbell, color: 'text-orange-400' },
  { id: 'hydration', title: 'Hydration', icon: Droplets, color: 'text-cyan-400' },
  { id: 'prevention', title: 'Prevention', icon: ShieldPlus, color: 'text-green-400' },
];

const TopicExplorer = () => {
  const navigate = useNavigate();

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
        {topics.map((topic, i) => {
          const Icon = topic.icon;
          return (
            <motion.div
              key={topic.id}
              onClick={() => navigate(`/topic/${topic.id}`)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glassmorphism p-8 flex flex-col items-center justify-center cursor-pointer group hover:border-wellness-cyan/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`mb-6 p-4 rounded-full bg-white/5 border border-white/10 ${topic.color} group-hover:bg-white/10 transition-colors`}
              >
                <Icon size={40} className="drop-shadow-[0_0_10px_currentColor]" />
              </motion.div>
              <h3 className="text-xl font-semibold">{topic.title}</h3>
              <p className="text-xs text-wellness-cyan mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                Read More &rarr;
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TopicExplorer;
