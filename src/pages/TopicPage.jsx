import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Brain, Apple, Moon, Dumbbell, Droplets, ShieldPlus } from 'lucide-react';

const topicData = {
  'mental-health': { 
    title: 'Mental Health', 
    icon: Brain, 
    color: 'text-purple-400', 
    glow: 'from-purple-500 to-indigo-500',
    content: "Mental health includes our emotional, psychological, and social well-being. It affects how we think, feel, and act. It also helps determine how we handle stress, relate to others, and make choices."
  },
  'nutrition': { 
    title: 'Nutrition', 
    icon: Apple, 
    color: 'text-red-400', 
    glow: 'from-red-500 to-orange-500',
    content: "Good nutrition is a vital part of leading a healthy lifestyle. Combined with physical activity, your diet can help you to reach and maintain a healthy weight, reduce your risk of chronic diseases, and promote your overall health."
  },
  'sleep': { 
    title: 'Sleep', 
    icon: Moon, 
    color: 'text-blue-400', 
    glow: 'from-blue-500 to-cyan-500',
    content: "Sleep is a complex biological process. While you are sleeping, you are unconscious, but your brain and body functions are still active. Doing a number of important jobs that help you stay healthy and function at your best."
  },
  'exercise': { 
    title: 'Exercise', 
    icon: Dumbbell, 
    color: 'text-orange-400', 
    glow: 'from-orange-500 to-yellow-500',
    content: "Regular physical activity is one of the most important things you can do for your health. Being physically active can improve your brain health, help manage weight, reduce the risk of disease, and strengthen bones and muscles."
  },
  'hydration': { 
    title: 'Hydration', 
    icon: Droplets, 
    color: 'text-cyan-400', 
    glow: 'from-cyan-500 to-blue-500',
    content: "Drinking enough water each day is crucial for many reasons: to regulate body temperature, keep joints lubricated, prevent infections, deliver nutrients to cells, and keep organs functioning properly."
  },
  'prevention': { 
    title: 'Disease Prevention', 
    icon: ShieldPlus, 
    color: 'text-green-400', 
    glow: 'from-green-500 to-emerald-500',
    content: "Disease prevention includes a range of activities — known as 'interventions' — aimed at reducing risks or threats to health. These include screenings, vaccinations, and making healthy choices to safeguard your future wellbeing."
  },
};

const TopicPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const data = topicData[topicId];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 text-white">
        <h2>Topic not found.</h2>
      </div>
    );
  }

  const Icon = data.icon;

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
        <ArrowLeft size={20} />
        Back to Topics
      </button>

      <div className="glassmorphism p-10 md:p-16 relative overflow-hidden rounded-3xl">
        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${data.glow} opacity-10 rounded-full blur-[80px] pointer-events-none`}></div>
        
        <div className={`inline-flex items-center justify-center p-5 rounded-2xl bg-white/5 border border-white/10 ${data.color} mb-8`}>
          <Icon size={48} />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{data.title}</h1>
        <div className="w-20 h-1 bg-gradient-to-r from-wellness-green to-wellness-cyan rounded-full mb-8"></div>
        
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl">
          {data.content}
        </p>

        <div className="mt-12 bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10">
          <h3 className="text-2xl font-semibold mb-4 text-wellness-cyan">Key Takeaways</h3>
          <ul className="space-y-4 text-gray-300 list-disc list-inside marker:text-wellness-cyan">
            <li>Consistency is essential for maintaining this pillar of health.</li>
            <li>Consult with professionals before making drastic routine changes.</li>
            <li>Small, daily habits produce massive long-term results over time.</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default TopicPage;
