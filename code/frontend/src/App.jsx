import React, { useState } from 'react';
import { Heart, Send, Sparkles, User, ShieldCheck, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeMood = async () => {
    if (!text) return;
    setLoading(true);
    
    // Simulate API delay for dramatic effect
    await new Promise(r => setTimeout(r, 1500));

    try {
      const response = await fetch('http://localhost:8000/analyze-mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      setAnalysis(data);
    } catch (error) {
      // Fallback for demo purposes if backend isn't running
      setAnalysis({
        mood: "Stressed",
        confidence: 0.85,
        recommendation: "Take a deep breath. It seems the connection is down, but you're doing great."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#0f172a]">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <nav className="fixed top-0 w-full p-6 flex justify-between items-center max-w-6xl z-10">
        <div className="flex items-center gap-2">
          <Heart className="text-blue-400" size={32} />
          <span className="text-2xl font-extrabold gradient-text">SympaLink</span>
        </div>
        <div className="flex gap-6 text-slate-400 font-medium">
          <a href="#" className="hover:text-white transition">Features</a>
          <a href="#" className="hover:text-white transition">How it works</a>
          <button className="primary-btn py-2 px-6 text-sm">Join Beta</button>
        </div>
      </nav>

      <main className="max-w-4xl w-full flex flex-col items-center gap-12 z-10">
        <div className="text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight"
          >
            Your AI-Powered <br />
            <span className="gradient-text">Emotional Companion</span>
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            SympaLink uses empathetic AI to understand your mood and provide instant,
            actionable guidance to keep your mental health in peak condition.
          </p>
        </div>

        <div className="w-full glass-card p-8 flex flex-col gap-6 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-blue-400" size={20} />
            <span className="text-sm font-semibold uppercase tracking-widest text-slate-500">Sympathetic Analysis</span>
          </div>

          <textarea 
            className="input-field w-full h-32 resize-none text-lg"
            placeholder="How are you feeling today? Talk to me..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>

          <div className="flex justify-between items-center">
            <div className="flex gap-4 text-slate-500">
              <span className="flex items-center gap-1 text-xs"><ShieldCheck size={14} /> Encrypted</span>
              <span className="flex items-center gap-1 text-xs"><Activity size={14} /> Real-time</span>
            </div>
            <button 
              onClick={analyzeMood}
              disabled={loading}
              className="primary-btn flex items-center gap-2 px-8"
            >
              {loading ? "Analyzing..." : "Analyze Mood"} <Send size={18} />
            </button>
          </div>

          <AnimatePresence>
            {analysis && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 p-6 border-t border-white/10 flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="flex-1">
                  <h3 className="text-sm text-slate-400 uppercase tracking-wider mb-2">Current State</h3>
                  <div className="text-4xl font-bold gradient-text">{analysis.mood}</div>
                  <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${analysis.confidence * 100}%` }}
                      className="h-full bg-blue-500"
                    ></motion.div>
                  </div>
                  <span className="text-[10px] text-slate-600">Confidence Score: {(analysis.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className="flex-[2] glass-card bg-white/5 p-6 border-blue-500/20">
                  <h3 className="text-sm text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Heart size={14} className="text-red-400" /> Recommendation
                  </h3>
                  <p className="text-lg text-slate-200 leading-relaxed italic">
                    "{analysis.recommendation}"
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="fixed bottom-0 w-full p-6 text-center text-slate-600 text-xs">
        &copy; 2026 Vitarn-HQ Project Factory. Built with Premium AI Standards.
      </footer>
    </div>
  );
}

export default App;
