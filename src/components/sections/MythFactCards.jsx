import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mythsService } from '../../services/myths.service';

const FlipCard = ({ myth, fact }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full h-64 perspective-1000 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-all duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front - Myth */}
        <div className="absolute inset-0 backface-hidden glassmorphism flex flex-col justify-center items-center p-8 text-center bg-white/5 hover:bg-white/10 transition-colors border border-red-500/30">
          <span className="text-red-400 font-bold mb-2 tracking-widest uppercase text-xs">Myth</span>
          <h3 className="text-xl font-semibold">{myth}</h3>
        </div>
        
        {/* Back - Fact */}
        <div 
          className="absolute inset-0 backface-hidden glassmorphism flex flex-col justify-center items-center p-8 text-center bg-wellness-green/10 border border-wellness-green/30"
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
        >
          <span className="text-wellness-green font-bold mb-2 tracking-widest uppercase text-xs">Fact</span>
          <p className="text-lg font-medium">{fact}</p>
        </div>
      </motion.div>
    </div>
  );
};

const MythFactCards = () => {
  const [statements, setStatements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyths = async () => {
      try {
        const data = await mythsService.getMyths();
        setStatements(data);
      } catch (err) {
        console.error('Error fetching myths:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyths();
  }, []);

  return (
    <section className="w-full py-20 px-6 max-w-6xl mx-auto flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-wellness-green text-glow">Myth vs Fact</h2>
        <p className="text-gray-400">Click the cards to reveal the truth behind popular health misconceptions.</p>
      </motion.div>

      {loading ? (
        <div className="w-full flex justify-center text-wellness-cyan animate-pulse">Loading statements...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statements.map((s, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={s.id || i}
            >
              <FlipCard myth={s.myth} fact={s.fact} />
            </motion.div>
          ))}
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}} />
    </section>
  );
};

export default MythFactCards;
