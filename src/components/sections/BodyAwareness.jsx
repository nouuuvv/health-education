import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, HeartPulse, Wind, Utensils, Activity } from 'lucide-react';

const BodySilhouette = () => (
  <svg viewBox="0 0 100 200" className="w-full h-full text-white/5 drop-shadow-[0_0_20px_rgba(6,182,212,0.1)]" stroke="currentColor" fill="currentColor">
    {/* Head */}
    <circle cx="50" cy="20" r="12" />
    {/* Torso */}
    <path d="M 50 35 C 75 35, 80 40, 80 50 L 75 100 C 70 110, 60 115, 50 115 C 40 115, 30 110, 25 100 L 20 50 C 20 40, 25 35, 50 35 Z" />
    {/* Arms */}
    <path d="M 80 50 L 95 90 C 97 95, 93 100, 90 95 L 75 60" />
    <path d="M 20 50 L 5 90 C 3 95, 7 100, 10 95 L 25 60" />
    {/* Legs */}
    <path d="M 40 115 L 35 180 C 34 190, 42 190, 45 180 L 50 140" />
    <path d="M 60 115 L 65 180 C 66 190, 58 190, 55 180 L 50 140" />
  </svg>
);

const bodyZones = [
  { id: 'head', label: 'Mental System', icon: Brain, info: 'Crucial for mental health. Requires rest, hydration, and positive stimulation.', x: '50%', y: '10%' },
  { id: 'heart', label: 'Cardiovascular', icon: HeartPulse, info: 'The engine of your body. Needs cardiovascular exercise and emotional peace.', x: '50%', y: '25%' },
  { id: 'lungs', label: 'Respiratory', icon: Wind, info: 'Oxygen source. Deep breathing exercises reduce stress instantly.', x: '35%', y: '25%' },
  { id: 'stomach', label: 'Digestive', icon: Utensils, info: 'Your second brain. Microbiome health directly impacts mood and immunity.', x: '50%', y: '45%' },
  { id: 'muscles', label: 'Musculoskeletal', icon: Activity, info: 'Movement is medicine. Consistent stretching prevents long-term decay.', x: '35%', y: '75%' },
];

const BodyAwareness = () => {
  const [activeZone, setActiveZone] = useState(null);

  return (
    <section id="body" className="w-full min-h-screen py-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2">
        <h2 className="text-4xl font-bold mb-6">Interactive Body Map</h2>
        <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
          Click the glowing nodes on the body silhouette to reveal essential facts about your interconnected systems and how to care for them.
        </p>

        <div className="relative h-[500px] w-full max-w-[250px] mx-auto flex items-center justify-center">
          <BodySilhouette />

          {bodyZones.map((zone) => (
            <motion.button
              key={zone.id}
              className={`absolute w-6 h-6 rounded-full -ml-3 -mt-3 shadow-[0_0_15px_currentColor] z-10 ${activeZone === zone.id ? 'bg-wellness-cyan text-wellness-cyan scale-125' : 'bg-wellness-green/70 text-wellness-green hover:bg-wellness-green hover:text-wellness-green'}`}
              style={{ left: zone.x, top: zone.y }}
              whileHover={{ scale: 1.2 }}
              onClick={() => setActiveZone(zone.id)}
            >
              <div className="absolute inset-0 bg-current rounded-full animate-ping opacity-30"></div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="w-full md:w-1/2 min-h-[400px] flex items-center">
        <AnimatePresence mode="wait">
          {activeZone ? (() => {
            const activeData = bodyZones.find(z => z.id === activeZone);
            const Icon = activeData?.icon;
            return (
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="glassmorphism p-10 w-full flex flex-col items-center md:items-start text-center md:text-left shadow-2xl border-white/20"
              >
                <div className="mb-6 bg-white/5 p-6 rounded-full border border-white/10 text-wellness-cyan shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                  <Icon size={64} />
                </div>
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-wellness-green to-wellness-cyan mb-4">
                  {activeData?.label}
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {activeData?.info}
                </p>
              </motion.div>
            );
          })() : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glassmorphism p-10 w-full h-[300px] flex flex-col items-center justify-center border-dashed border-white/20"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 animate-pulse mb-4"></div>
              <p className="text-gray-500 text-center">
                Select a body zone to view interactive biology details.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BodyAwareness;
