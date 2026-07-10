import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { insightsService } from '../../services/insights.service';

const TipsGrid = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const data = await insightsService.getInsights();
        setTips(data);
      } catch (err) {
        console.error('Error fetching tips:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTips();
  }, []);

  return (
    <section id="tips" className="w-full min-h-screen py-20 px-6 max-w-6xl mx-auto flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-left border-l-4 border-wellness-green pl-6"
      >
        <h2 className="text-4xl font-bold mb-4">Daily Health Insights</h2>
        <p className="text-gray-400">Dynamic tips to improve your wellbeing daily.</p>
      </motion.div>

      {loading ? (
        <div className="w-full flex justify-center text-wellness-cyan animate-pulse">Loading insights...</div>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {tips.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(6, 182, 212, 0.2)' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glassmorphism p-6 break-inside-avoid"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-wellness-cyan mb-2">{tip.category}</div>
              <h3 className="text-xl font-semibold mb-3">{tip.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{tip.description}</p>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TipsGrid;
