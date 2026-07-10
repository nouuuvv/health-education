import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Activity, CheckCircle, RefreshCcw, Droplets, BrainCircuit, Moon } from 'lucide-react';

const ZenBreathing = () => {
  const [phase, setPhase] = useState('idle'); // idle, inhale, hold, exhale
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let timer;
    if (phase === 'inhale' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (phase === 'inhale' && timeLeft === 0) {
      setPhase('hold');
      setTimeLeft(7);
    } else if (phase === 'hold' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (phase === 'hold' && timeLeft === 0) {
      setPhase('exhale');
      setTimeLeft(8);
    } else if (phase === 'exhale' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (phase === 'exhale' && timeLeft === 0) {
      // Loop it
      setPhase('inhale');
      setTimeLeft(4);
    }
    return () => clearTimeout(timer);
  }, [phase, timeLeft]);

  const startSession = () => {
    setPhase('inhale');
    setTimeLeft(4);
  };

  const stopSession = () => {
    setPhase('idle');
    setTimeLeft(0);
  };

  let circleScale = 1;
  let instruction = 'Ready to begin?';
  let color = 'from-wellness-cyan to-blue-500';

  if (phase === 'inhale') {
    circleScale = 1.6;
    instruction = 'Breathe In Slowly...';
    color = 'from-wellness-green to-emerald-400';
  } else if (phase === 'hold') {
    circleScale = 1.6;
    instruction = 'Hold...';
    color = 'from-orange-400 to-yellow-500';
  } else if (phase === 'exhale') {
    circleScale = 1;
    instruction = 'Exhale Completely...';
    color = 'from-purple-400 to-indigo-500';
  }

  return (
    <div className="flex flex-col items-center justify-center pt-8 pb-4 w-full h-full">
      <div className="relative w-32 h-32 flex items-center justify-center mb-6">
        {/* Breathing Orb */}
        <motion.div
          animate={{ scale: circleScale }}
          transition={{ duration: phase === 'inhale' ? 4 : phase === 'exhale' ? 8 : 0.5, ease: "easeInOut" }}
          className={`absolute inset-0 rounded-full bg-gradient-to-tr ${color} opacity-40 blur-xl`}
        ></motion.div>
        
        <motion.div
          animate={{ scale: circleScale }}
          transition={{ duration: phase === 'inhale' ? 4 : phase === 'exhale' ? 8 : 0.5, ease: "easeInOut" }}
          className={`relative w-20 h-20 rounded-full bg-gradient-to-tr ${color} flex items-center justify-center shadow-lg border border-white/20 z-10`}
        >
           {phase !== 'idle' && <span className="text-2xl font-bold text-white drop-shadow-md">{timeLeft}</span>}
        </motion.div>
      </div>

      <h3 className="text-xl font-semibold mb-2 h-8">{instruction}</h3>
      <p className="text-gray-400 text-sm mb-6 max-w-sm text-center">
        The 4-7-8 technique is a natural tranquilizer for your nervous system.
      </p>

      {phase === 'idle' ? (
        <button 
          onClick={startSession}
          className="bg-white/10 hover:bg-white/20 border border-white/20 px-8 py-2 rounded-full font-medium transition-colors text-wellness-cyan"
        >
          Start Session
        </button>
      ) : (
        <button 
          onClick={stopSession}
          className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-8 py-2 rounded-full font-medium transition-colors text-red-400"
        >
          End Session
        </button>
      )}
    </div>
  );
};

const WellnessCheckIn = () => {
  const [sleep, setSleep] = useState(null);
  const [stress, setStress] = useState(null);
  const [water, setWater] = useState(null);
  const [result, setResult] = useState(null);

  const analyze = () => {
    let score = 0;
    
    if (sleep === '7-8h' || sleep === '9+h') score += 40;
    else if (sleep === '5-6h') score += 20;

    if (stress === 'Relaxed' || stress === 'Mild') score += 30;
    else if (stress === 'Overwhelmed') score += 10;

    if (water === 'Well' || water === 'Moderate') score += 30;
    else if (water === 'Sips') score += 10;

    let message = '';
    let status = '';

    if (score >= 80) {
      status = 'Excellent';
      message = "You're in a clear flow state today! Keep maintaining this incredible balance.";
    } else if (score >= 50) {
      status = 'Warning';
      message = "You are doing okay, but your body is hinting for rest. Consider a glass of water and stepping away from your screen for a few minutes.";
    } else {
      status = 'Critical';
      message = "Your energy reserves are severely depleted. Please prioritize going to bed early tonight, and do a 4-7-8 breathing session now.";
    }

    setResult({ score, status, message });
  };

  const OptionPill = ({ label, icon: Icon, state, setState, value }) => (
    <button
      onClick={() => setState(value)}
      className={`flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-lg border transition-all ${state === value ? 'bg-wellness-cyan/20 border-wellness-cyan text-wellness-cyan' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
    >
      <Icon size={14} /> {label}
    </button>
  );

  return (
    <div className="p-6 w-full max-w-xl mx-auto h-full flex flex-col justify-center">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">How did you sleep last night?</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <OptionPill label="< 5 hrs" icon={Moon} state={sleep} setState={setSleep} value="<5h" />
                <OptionPill label="5-6 hrs" icon={Moon} state={sleep} setState={setSleep} value="5-6h" />
                <OptionPill label="7-8 hrs" icon={Moon} state={sleep} setState={setSleep} value="7-8h" />
                <OptionPill label="9+ hrs" icon={Moon} state={sleep} setState={setSleep} value="9+h" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">Current Mental State</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <OptionPill label="Relaxed" icon={BrainCircuit} state={stress} setState={setStress} value="Relaxed" />
                <OptionPill label="Mild Stress" icon={BrainCircuit} state={stress} setState={setStress} value="Mild" />
                <OptionPill label="Overwhelmed" icon={BrainCircuit} state={stress} setState={setStress} value="Overwhelmed" />
                <OptionPill label="Burnout" icon={BrainCircuit} state={stress} setState={setStress} value="Burnout" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">Hydration Levels today</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <OptionPill label="Almost None" icon={Droplets} state={water} setState={setWater} value="None" />
                <OptionPill label="A Few Sips" icon={Droplets} state={water} setState={setWater} value="Sips" />
                <OptionPill label="Moderate" icon={Droplets} state={water} setState={setWater} value="Moderate" />
                <OptionPill label="Well Hydrated" icon={Droplets} state={water} setState={setWater} value="Well" />
              </div>
            </div>

            <button 
              onClick={analyze}
              disabled={!sleep || !stress || !water}
              className={`mt-4 w-full font-bold py-3 text-sm rounded-xl transition-all ${(!sleep || !stress || !water) ? 'bg-white/5 text-gray-600 cursor-not-allowed border border-white/10' : 'bg-gradient-to-r from-wellness-green to-wellness-cyan text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]'}`}
            >
              Analyze Status
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-2 relative"
          >
            <div className={`mb-4 p-4 rounded-full border bg-white/5 shadow-2xl ${
              result.status === 'Excellent' ? 'text-wellness-green border-wellness-green text-shadow-[0_0_20px_rgba(16,185,129,0.5)]' :
              result.status === 'Warning' ? 'text-orange-400 border-orange-400' : 'text-red-400 border-red-400'
            }`}>
              {result.status === 'Excellent' ? <CheckCircle size={48} /> : <Activity size={48} />}
            </div>
            
            <h3 className="text-3xl font-bold mb-1">{result.score}% Status</h3>
            <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${result.status === 'Excellent' ? 'text-wellness-green' : result.status === 'Warning' ? 'text-orange-400' : 'text-red-400'}`}>{result.status}</div>
            
            <p className="text-gray-300 leading-relaxed mb-8 max-w-sm text-sm">
              {result.message}
            </p>

            <button 
              onClick={() => { setResult(null); setSleep(null); setStress(null); setWater(null); }}
              className="flex items-center gap-2 text-sm font-medium text-wellness-cyan hover:text-white transition-colors"
            >
              <RefreshCcw size={16} /> Assess Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const InteractiveTools = () => {
  const [activeTab, setActiveTab] = useState('breathing');

  return (
    <section id="interactive" className="w-full py-20 px-6 max-w-4xl mx-auto flex flex-col justify-center items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Your Interactive Studio</h2>
        <p className="text-gray-400 max-w-lg mx-auto">
          Take a moment for yourself. Try taking a deep breath or assessing your wellbeing today.
        </p>
      </motion.div>

      <div className="w-full glassmorphism rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
        {/* Tabs */}
        <div className="flex w-full border-b border-white/10">
          <button 
            onClick={() => setActiveTab('breathing')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-all ${activeTab === 'breathing' ? 'bg-white/10 text-wellness-cyan border-b-2 border-wellness-cyan' : 'bg-transparent text-gray-400 hover:bg-white/5'}`}
          >
            <Wind size={16} /> Zen Breathing
          </button>
          <button 
            onClick={() => setActiveTab('checkin')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-all ${activeTab === 'checkin' ? 'bg-white/10 text-wellness-green border-b-2 border-wellness-green' : 'bg-transparent text-gray-400 hover:bg-white/5'}`}
          >
            <Activity size={16} /> Daily Check-in
          </button>
        </div>

        {/* Content Region Fixed Height */}
        <div className="w-full relative h-[380px] overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
             {activeTab === 'breathing' ? (
               <motion.div key="breath" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute inset-0 w-full h-full">
                 <ZenBreathing />
               </motion.div>
             ) : (
               <motion.div key="checkin" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="absolute inset-0 w-full h-full">
                 <WellnessCheckIn />
               </motion.div>
             )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTools;
