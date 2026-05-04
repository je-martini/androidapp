/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { Settings } from "lucide-react";

export default function App() {
  const [isBooping, setIsBooping] = useState(false);
  const [boopCount, setBoopCount] = useState(1284);
  const [streak] = useState("12d");

  const playBoop = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const audioCtx = new AudioContextClass();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        150,
        audioCtx.currentTime + 0.15
      );

      gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioCtx.currentTime + 0.15
      );

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
      
      setIsBooping(true);
      setBoopCount(prev => prev + 1);
      setTimeout(() => setIsBooping(false), 150);
    } catch (e) {
      console.error("Audio failed:", e);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center font-sans text-white relative overflow-hidden select-none touch-none">
      {/* Mesh Gradient Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Android Phone Frame Simulation */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[360px] h-full max-h-[740px] md:h-[740px] bg-black/40 rounded-[48px] border-[6px] border-gray-800 shadow-2xl relative overflow-hidden flex flex-col items-center backdrop-blur-3xl z-10"
      >
        
        {/* Status Bar */}
        <div className="w-full h-8 flex items-center justify-between px-8 pt-4">
          <span className="text-[10px] font-medium opacity-80">12:45</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-3 h-3 rounded-full border border-white/40"></div>
            <div className="w-4 h-2.5 bg-white/60 rounded-sm"></div>
          </div>
        </div>

        {/* App Header */}
        <header className="mt-8 text-center">
          <motion.h1 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-black tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
          >
            Boop.
          </motion.h1>
          <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1 font-bold">Sonic Utility</p>
        </header>

        {/* The One Button (Boop Trigger) */}
        <main className="flex-1 flex items-center justify-center w-full relative">
          <div className="relative group">
            {/* Glow effect behind button */}
            <motion.div 
              animate={isBooping ? { scale: 1.5, opacity: 0.4 } : { scale: 1, opacity: 0.15 }}
              className="absolute inset-0 bg-cyan-400 rounded-full blur-3xl"
            />
            
            <motion.button 
              id="boop-button"
              onClick={playBoop}
              whileTap={{ scale: 0.92 }}
              className="relative w-48 h-48 rounded-full bg-white/5 border border-white/20 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.1)] transition-all cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
              
              <div className="w-32 h-32 rounded-full border-4 border-cyan-400/30 flex items-center justify-center">
                <motion.div 
                  animate={isBooping ? { scale: [1, 1.2, 1] } : {}}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/30 flex items-center justify-center"
                >
                  <span className="text-4xl">👆</span>
                </motion.div>
              </div>
              
              <motion.div 
                animate={isBooping ? { y: 5, opacity: 0.5 } : { y: 0, opacity: 1 }}
                className="absolute -bottom-10 flex flex-col items-center"
              >
                 <div className="text-cyan-400 text-[10px] font-bold tracking-[0.2em] uppercase">Tap to Boop</div>
              </motion.div>
            </motion.button>
          </div>
        </main>

        {/* Stats / History (Frosted Glass Cards) */}
        <div className="w-full px-6 pb-20 grid grid-cols-2 gap-3 relative z-20">
          <motion.div 
            whileHover={{ y: -2 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <div className="text-[9px] uppercase tracking-wider text-white/40 mb-1 font-bold">Total Boops</div>
            <motion.div 
              key={boopCount}
              initial={{ scale: 1.1, color: "#22d3ee" }}
              animate={{ scale: 1, color: "#fff" }}
              className="text-2xl font-bold tabular-nums"
            >
              {boopCount.toLocaleString()}
            </motion.div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -2 }}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <div className="text-[9px] uppercase tracking-wider text-white/40 mb-1 font-bold">Streak</div>
            <div className="text-2xl font-bold tabular-nums">{streak}</div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -2 }}
            className="col-span-2 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between backdrop-blur-md"
          >
            <div>
              <div className="text-[9px] uppercase tracking-wider text-white/40 mb-1 font-bold">Current Sound</div>
              <div className="text-sm font-semibold tracking-tight">Classic 8-bit Pop</div>
            </div>
            <motion.button 
              whileTap={{ rotate: 90 }}
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Settings size={18} className="text-white/60" />
            </motion.button>
          </motion.div>
        </div>

        {/* Android Navigation Bar (Simulated) */}
        <div className="w-full h-12 flex items-center justify-center gap-12 pb-4 mt-auto">
          <div className="w-3.5 h-3.5 border-2 border-white/20 rounded-sm rotate-45"></div>
          <div className="w-3.5 h-3.5 border-2 border-white/20 rounded-full"></div>
          <div className="w-3.5 h-3.5 bg-white/20 rounded-sm"></div>
        </div>
      </motion.div>

      {/* Explainer Label (Background Decor) */}
      <div className="absolute bottom-8 left-8 text-white/10 hidden lg:flex flex-col">
        <span className="text-[10px] uppercase tracking-widest font-black leading-none mb-1">Preview Mode</span>
        <span className="text-xs font-medium">Pixel 8 Pro • Frosted UI v1.4</span>
      </div>
    </div>
  );
}

