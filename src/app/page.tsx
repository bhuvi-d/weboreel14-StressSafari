"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Scroll, ArrowDown, Sparkles, MapPin, TreePine, Ghost, Share2, RefreshCcw, Compass, Leaf, TreeDeciduous } from "lucide-react";
import { QUESTIONS, CREATURES } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Falling Leaves Component for the Final Reveal
function FallingLeaves() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            top: -50, 
            left: `${Math.random() * 100}%`,
            rotate: 0,
            opacity: 0
          }}
          animate={{ 
            top: "110%", 
            left: `${(Math.random() * 100) + (Math.random() * 20 - 10)}%`,
            rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: 4 + Math.random() * 4, 
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute"
        >
          <Leaf 
            className={cn(
              "w-6 h-6",
              i % 3 === 0 ? "text-emerald-800/60" : i % 2 === 0 ? "text-gold/40" : "text-amber-900/50"
            )} 
            style={{ transform: `scale(${0.5 + Math.random()})` }}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function StressSafari() {
  const [mounted, setMounted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [forestMood, setForestMood] = useState<"anxiety" | "chill" | "chaos">("chill");
  const [creatureScores, setCreatureScores] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);
  
  const [treePositions, setTreePositions] = useState<{left: string, scale: number}[]>([]);
  const [fireflyData, setFireflyData] = useState<{left: string, top: string, x: number[], y: number[], duration: number}[]>([]);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const treeParallax = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  useEffect(() => {
    setMounted(true);
    setTreePositions([...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      scale: 0.5 + Math.random()
    })));
    setFireflyData([...Array(15)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      x: [0, Math.random() * 100 - 50, 0],
      y: [0, Math.random() * 100 - 50, 0],
      duration: 5 + Math.random() * 5
    })));
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
  };

  useEffect(() => {
    if (audioRef.current && hasStarted) {
      if (isMuted) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
    }
  }, [isMuted, hasStarted]);

  const handleAnswer = (questionIndex: number, optionIndex: number) => {
    if (answers[questionIndex] !== undefined) return;

    const question = QUESTIONS[questionIndex];
    const option = question.options[optionIndex];
    
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionIndex;
    setAnswers(newAnswers);

    const newScores = { ...creatureScores };
    Object.entries(option.creatureWeights).forEach(([name, weight]) => {
      newScores[name] = (newScores[name] || 0) + weight;
    });
    setCreatureScores(newScores);
    setForestMood(option.impact);

    setTimeout(() => {
      setAnsweredCount(prev => prev + 1);
    }, 500);

    if (questionIndex === QUESTIONS.length - 1) {
      setTimeout(() => {
        setShowResult(true);
      }, 2000);
    }
  };

  const getResultCreature = () => {
    let maxScore = -1;
    let winner = CREATURES[0];
    Object.entries(creatureScores).forEach(([name, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winner = CREATURES.find(c => c.name === name) || CREATURES[0];
      }
    });
    return winner;
  };

  if (!mounted) return <div className="bg-[#0a1a0a] min-h-screen" />;

  return (
    <main className="relative min-h-[700vh] bg-[#0a1a0a] text-emerald-50 selection:bg-gold/30 selection:text-gold">
      {/* Splash Screen */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[200] bg-[#0a1a0a] flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/fog.png')] bg-repeat" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="z-10"
            >
              <div className="mb-8 flex justify-center">
                <div className="p-6 rounded-full bg-gold/10 border border-gold/20 animate-pulse">
                  <TreeDeciduous className="w-12 h-12 text-gold" />
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-black gold-text tracking-tighter mb-4">
                STRESSSAFARI
              </h1>
              <p className="text-emerald-200/60 max-w-md mx-auto mb-12 italic leading-relaxed">
                The forest is waiting. <br /> Discover the creature that lives within your stress.
              </p>
              
              <button
                onClick={handleStart}
                className="group relative px-12 py-5 bg-gold text-forest-dark font-black rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative z-10 flex items-center gap-3 text-lg">
                  ENTER THE WOODS <ArrowDown className="w-5 h-5 animate-bounce" />
                </span>
              </button>
              
              <p className="mt-8 text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">
                Audio experience recommended
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Elements */}
      {hasStarted && <FallingLeaves />}
      
      {/* Robust Audio Element */}
      <audio 
        ref={audioRef}
        loop 
        preload="auto"
        src="/audio/forest.mp3"
      />

      {/* Fixed Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 bg-[url('/images/forest_hero.png')] bg-cover bg-center opacity-40 scale-110"
        />
        <div className={cn(
          "absolute inset-0 transition-colors duration-2000",
          forestMood === "anxiety" ? "bg-red-950/30" : 
          forestMood === "chaos" ? "bg-purple-950/30" : 
          "bg-emerald-950/20"
        )} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a1a0a]/50 to-[#0a1a0a]" />
        
        {/* Parallax Trees */}
        <motion.div style={{ y: treeParallax }} className="absolute inset-0 opacity-10">
          {treePositions.map((pos, i) => (
            <TreePine 
              key={i} 
              className="absolute w-32 h-32 text-emerald-500"
              style={{ 
                left: pos.left, 
                top: `${i * 10}%`,
                transform: `scale(${pos.scale})`
              }} 
            />
          ))}
        </motion.div>

        {/* Animated Fog */}
        <div className="absolute inset-0 fog-layer opacity-40 bg-[url('https://www.transparenttextures.com/patterns/fog.png')] bg-repeat" />
        
        {/* Fireflies */}
        <div className="absolute inset-0 pointer-events-none">
          {fireflyData.map((data, i) => (
            <motion.div
              key={i}
              animate={{
                x: data.x,
                y: data.y,
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: data.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-1 h-1 bg-gold rounded-full blur-[1px]"
              style={{
                left: data.left,
                top: data.top,
              }}
            />
          ))}
        </div>
      </div>

      {/* Audio Toggle */}
      <div className="fixed top-6 right-6 z-[110] flex flex-col items-end gap-3">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="glass p-4 rounded-full hover:scale-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] group"
        >
          {isMuted ? (
            <VolumeX className="w-6 h-6 text-white/40 group-hover:text-white" />
          ) : (
            <Volume2 className="w-6 h-6 text-gold animate-pulse" />
          )}
        </button>
      </div>

      {/* Progress Tracker */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <Compass className="w-6 h-6 text-gold/40 animate-[spin_10s_linear_infinite]" />
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        </div>
        {QUESTIONS.map((_, i) => (
          <div key={i} className="relative group">
            <motion.div 
              animate={{ 
                scale: i === answeredCount ? 1.5 : 1,
                backgroundColor: i < answeredCount ? "#d4af37" : "rgba(255,255,255,0.1)"
              }}
              className="w-2 h-2 rounded-full cursor-help"
            />
            {i === answeredCount && (
              <motion.div 
                layoutId="active-dot"
                className="absolute inset-0 w-2 h-2 rounded-full bg-gold blur-sm"
              />
            )}
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="z-10"
        >
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-gold/60 text-sm tracking-[0.5em] uppercase mb-4"
          >
            Welcome to the
          </motion.div>
          <h1 className="text-7xl md:text-[10rem] font-black gold-text tracking-tighter mb-4 drop-shadow-2xl leading-none">
            STRESS<br className="md:hidden" />SAFARI
          </h1>
          <p className="text-xl md:text-2xl text-emerald-200/60 max-w-2xl mx-auto italic mb-16 font-light">
            Somewhere in these woods lives the creature built from your stress. <br className="hidden md:block" />
            Every answer leads you deeper into the clearing.
          </p>
          
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-3 text-gold/80"
          >
            <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center p-1">
              <motion.div 
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-gold rounded-full"
              />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll to Enter</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Journey Sections */}
      <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-[20vh]">
        {QUESTIONS.map((q, qIdx) => (
          <section 
            key={q.id} 
            className={cn(
              "min-h-screen py-24 flex flex-col justify-center transition-all duration-1000",
              qIdx > answeredCount ? "opacity-10 opacity-0 blur-lg pointer-events-none" : "opacity-100 blur-0"
            )}
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass p-8 md:p-16 rounded-[3rem] relative overflow-hidden group"
            >
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gold/60">The Forest Trail</span>
                  <h3 className="text-xl font-bold">Zone {q.id}: {qIdx === 0 ? "Entry" : qIdx === 4 ? "The Deep Woods" : "The Inner Trail"}</h3>
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight tracking-tight">
                {q.text}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleAnswer(qIdx, oIdx)}
                    className={cn(
                      "text-left p-8 rounded-[2rem] border-2 transition-all duration-500 relative overflow-hidden group/opt",
                      answers[qIdx] === oIdx 
                        ? "bg-gold/20 border-gold shadow-[0_0_40px_rgba(212,175,55,0.1)] scale-[1.02]" 
                        : answers[qIdx] !== undefined 
                          ? "bg-white/5 border-white/5 opacity-50 grayscale"
                          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] hover:-translate-y-1"
                    )}
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xl font-bold pr-4">{opt.text}</span>
                      {answers[qIdx] === oIdx && <Sparkles className="w-6 h-6 text-gold animate-bounce" />}
                    </div>
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {answers[qIdx] !== undefined && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 pt-12 border-t border-white/10"
                  >
                    <div className="flex items-start gap-6 bg-gold/5 p-6 rounded-3xl border border-gold/10">
                      <div className="p-4 rounded-2xl bg-gold/20 text-gold shrink-0">
                        <Compass className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-gold/60 text-[10px] font-black uppercase tracking-widest mb-2">Clue Discovered</p>
                        <p className="text-xl md:text-2xl text-emerald-100 italic leading-relaxed">
                          "{q.options[answers[qIdx]].clue}"
                        </p>
                      </div>
                    </div>
                    
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="mt-8 flex justify-center text-gold/40 gap-2 items-center text-xs uppercase tracking-[0.3em]"
                    >
                      <span>Keep Scrolling to go deeper</span>
                      <ArrowDown className="w-3 h-3 animate-bounce" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </section>
        ))}

        {/* Final Reveal Clearing */}
        {answeredCount >= QUESTIONS.length && (
          <section className="min-h-screen py-24 flex flex-col items-center justify-center">
            {showResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
              >
                <div className="text-center mb-12">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gold uppercase tracking-[0.5em] text-sm font-bold mb-4"
                  >
                    Discovery Complete
                  </motion.div>
                  <h2 className="text-6xl md:text-8xl font-black gold-text mb-4 drop-shadow-lg">
                    You Found It
                  </h2>
                </div>
                
                <div className={cn(
                  "mx-auto glass overflow-hidden rounded-[4rem] border border-white/20 shadow-2xl transition-all duration-1000",
                  "bg-gradient-to-br max-w-5xl",
                  getResultCreature().color
                )}>
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/2 relative aspect-square lg:aspect-auto">
                      <img 
                        src={getResultCreature().image} 
                        alt={getResultCreature().name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r" />
                    </div>
                    
                    <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                      <h3 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
                        {getResultCreature().name}
                      </h3>
                      
                      <p className="text-2xl text-white/80 mb-10 font-light leading-relaxed">
                        {getResultCreature().summary}
                      </p>
                      
                      <div className="bg-black/30 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10 mb-10 relative overflow-hidden group">
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
                        <h4 className="text-gold font-black uppercase tracking-[0.3em] text-xs mb-4 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" /> Forest Wisdom
                        </h4>
                        <p className="text-xl text-emerald-50 leading-relaxed italic">
                          "{getResultCreature().tip}"
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <button 
                          onClick={() => window.location.reload()}
                          className="flex-1 py-6 bg-gold text-forest-dark font-black rounded-2xl hover:bg-white hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3"
                        >
                          <RefreshCcw className="w-5 h-5" /> RE-ENTER WOODS
                        </button>
                        <button 
                          onClick={() => {
                            const text = `I tracked my stress to the deep woods and found the ${getResultCreature().name}! 🌲🐾 Try the StressSafari:`;
                            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`);
                          }}
                          className="flex-1 py-6 glass text-white font-black rounded-2xl hover:bg-white/10 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                        >
                          <Share2 className="w-5 h-5" /> SHARE DISCOVERY
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-16 text-center text-emerald-200/40 italic text-lg max-w-2xl mx-auto">
                  "You do not defeat your stress by hunting it. <br className="hidden md:block" />
                  You calm it by understanding it."
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center gap-8"
              >
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 border-4 border-gold/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-gold border-t-transparent rounded-full animate-spin" />
                  <TreePine className="absolute inset-0 m-auto w-8 h-8 text-gold animate-pulse" />
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-black gold-text animate-pulse tracking-widest uppercase">
                    Approaching the Clearing...
                  </p>
                  <p className="text-gold/40 text-sm mt-2 uppercase tracking-[0.3em]">The creature is near</p>
                </div>
              </motion.div>
            )}
          </section>
        )}
      </div>

      <div className="h-[40vh]" />

      <footer className="relative z-10 py-20 text-center border-t border-white/5 glass">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 text-gold/30">
            <div className="h-[1px] w-12 bg-current" />
            <Compass className="w-6 h-6" />
            <div className="h-[1px] w-12 bg-current" />
          </div>
          <p className="text-emerald-200/30 text-[10px] font-black uppercase tracking-[0.5em]">
            Built with Magic & Psychology • StressSafari 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
