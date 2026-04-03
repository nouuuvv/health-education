import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const TipsGrid = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In production, point to the actual backend API URL. Update manually for local testing.
    axios.get('http://localhost:5000/tips')
      .then(res => {
        setTips(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching tips:', err);
        // Fallback for visual demo when backend is off
        setTips([
          { id: 1, title: 'Morning Hydration', description: 'Drink a glass of water immediately after waking up to kickstart metabolism.', category: 'Hydration' },
          { id: 2, title: 'Digital Sunset', description: 'Avoid screens 1 hour before bed for deeper, restorative sleep.', category: 'Sleep' },
          { id: 3, title: 'Mindful Eating', description: 'Take 20 minutes to eat your meals to improve digestion & satiety.', category: 'Nutrition' }
        ]);
        setLoading(false);
      });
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
