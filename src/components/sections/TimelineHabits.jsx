import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { habitsService } from '../../services/habits.service';

const TimelineHabits = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const data = await habitsService.getHabits();
        setHabits(data);
      } catch (error) {
        console.error('Error fetching habits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHabits();
  }, []);

  return (
    <section id="habits" className="w-full py-20 px-6 max-w-4xl mx-auto flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Daily Healthy Habits</h2>
        <p className="text-gray-400">A blueprint for a balanced, vibrant day.</p>
      </motion.div>

      {loading ? (
        <div className="w-full flex justify-center text-wellness-cyan animate-pulse">Loading habits...</div>
      ) : (
        <div className="relative border-l border-white/20 ml-4 md:ml-10 space-y-12 pb-10">
          {habits.map((habit, i) => (
            <motion.div
              key={habit.id || i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-4 h-4 rounded-full bg-wellness-cyan left-[-8.5px] top-1.5 shadow-[0_0_10px_#06B6D4]"></div>
              <div className="glassmorphism p-6 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                <div className="absolute top-0 right-0 p-4 text-wellness-green text-sm font-bold opacity-50 group-hover:opacity-100 transition-opacity">
                  {habit.time_label}
                </div>
                <h3 className="text-xl font-bold mb-2">{habit.title}</h3>
                <p className="text-gray-300">{habit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TimelineHabits;
