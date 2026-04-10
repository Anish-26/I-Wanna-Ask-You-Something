import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Activity, Stethoscope, Thermometer, Syringe, Pill, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// -------------------------------------------------------------
// Data & Constants
// -------------------------------------------------------------

const milestones = [
  { year: "The First Exam", title: "When We Met", desc: "My heart skipped a beat, and not in the arrhythmia kind of way." },
  { year: "Initial Observation", title: "First Date", desc: "Symptoms included sweaty palms, dilated pupils, and butterflies in the stomach." },
  { year: "Chronic Condition", title: "Falling in Love", desc: "Diagnosis confirmed: A severe case of being completely in love." },
  { year: "Long-term Care", title: "Moving In together", desc: "Consolidating our medical records and our lives into one beautiful home." }
];

const diagnoses = [
  { icon: Heart, symptom: "Rapid Heartbeat", diagnosis: "Caused by your smile every single morning." },
  { icon: Activity, symptom: "Elevated Serotonin", diagnosis: "Directly linked to spending time with you." },
  { icon: Thermometer, symptom: "Feverish Affection", diagnosis: "An incurable warmth whenever you are near." },
  { icon: Stethoscope, symptom: "Skipped Beats", diagnosis: "Triggered whenever you look at me." },
  { icon: Syringe, symptom: "Addiction", diagnosis: "Hooked on your laugh and your gentle soul." },
  { icon: Pill, symptom: "The Best Medicine", diagnosis: "You are the cure to all my bad days." }
];

const photos = [
  { url: '/gallery/romantic_coffee_date_1775804469926.png', title: 'Coffee Dates' },
  { url: '/gallery/romantic_hike_1775804489086.png', title: 'Our Adventures' },
  { url: '/gallery/cozy_at_home_1775804508220.png', title: 'Lazy Sundays' },
  { url: '/gallery/beach_walk_1775804525283.png', title: 'Beach Walks' },
  { url: '/gallery/cooking_together_1775804545088.png', title: 'Cooking Together' },
  { url: '/gallery/evening_stroll_1775804561783.png', title: 'Evening Strolls' }
];

// -------------------------------------------------------------
// Components
// -------------------------------------------------------------

const SectionHeading = ({ children, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="flex flex-col items-center justify-center space-y-4 mb-16 text-center"
  >
    <div className="p-4 bg-sage/20 rounded-full text-sage shadow-sm border border-sage/30">
      {Icon && <Icon size={32} className="text-sage" />}
    </div>
    <h2 className="text-4xl md:text-5xl font-light text-gray-800 tracking-wide">{children}</h2>
    <div className="w-24 h-1 bg-rose-gold/50 rounded-full mt-4"></div>
  </motion.div>
);

const EkgAnimation = () => (
  <div className="relative w-full max-w-lg mx-auto h-32 flex items-center justify-center opacity-80">
    <svg viewBox="0 0 500 100" className="w-full h-full overflow-visible">
      <motion.path
        d="M 0 50 L 150 50 L 170 20 L 190 80 L 220 -20 L 250 120 L 280 10 L 300 50 L 500 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-rose-gold ekg-path filter drop-shadow-md"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  </div>
);

// -------------------------------------------------------------
// Main Application
// -------------------------------------------------------------

export default function App() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [proposalAccepted, setProposalAccepted] = useState(false);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const handleNoHover = () => {
    // Generate random coordinates within a reasonable range so it doesn't fly off screen
    const newX = (Math.random() - 0.5) * 300;
    const newY = (Math.random() - 0.5) * 300;
    setNoPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setProposalAccepted(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#A7BCA6', '#B76E79', '#FBFAF8', '#FFD700']
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#A7BCA6', '#B76E79', '#FBFAF8', '#FFD700']
      }));
    }, 250);
  };

  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative w-full bg-warm-white text-gray-800 font-sans selection:bg-rose-gold/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sage/10 rounded-full blur-3xl filter" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-gold/10 rounded-full blur-3xl filter" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center w-full max-w-3xl"
        >
          <motion.div 
            className="mb-8 flex justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <Heart className="text-rose-gold w-16 h-16 fill-rose-gold/20" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6 tracking-tight">
            Hello, <span className="text-sage font-style-italic">My Love</span>.
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-600 mb-12 font-light leading-relaxed">
            I've been monitoring my vitals lately, and the diagnosis is clear.<br/>
            I need you for the rest of my life.
          </p>

          <EkgAnimation />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToNext}
            className="mt-16 px-8 py-4 bg-sage text-white rounded-full font-medium tracking-wide shadow-lg hover:shadow-xl hover:bg-sage/90 transition-all flex items-center justify-center gap-3 mx-auto"
          >
            <Stethoscope size={20} />
            Check Vitals
            <ChevronDown size={20} className="animate-bounce" />
          </motion.button>
        </motion.div>
      </section>

      {/* The Chart (Timeline) */}
      <section className="relative min-h-screen py-24 px-6 z-10">
        <SectionHeading icon={Activity}>The Patient Chart</SectionHeading>
        
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-sage/30 transform md:-translate-x-1/2 rounded-full hidden sm:block" />

          <div className="space-y-16">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8",
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-rose-gold border-4 border-warm-white transform -translate-x-1/2 shadow-md hidden sm:block z-10"></div>
                
                <div className="w-full md:w-1/2" />
                <div className={cn(
                  "w-full md:w-1/2 bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-white/40",
                  idx % 2 === 0 ? "md:text-left" : "md:text-right text-left"
                )}>
                  <span className="text-rose-gold font-medium uppercase tracking-widest text-sm block mb-2">{milestone.year}</span>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-800">{milestone.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Diagnosis (Reasons Why) */}
      <section className="relative min-h-screen py-24 px-6 bg-sage/5 z-10">
        <div className="max-w-6xl mx-auto">
          <SectionHeading icon={Stethoscope}>The Diagnosis</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnoses.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-sage/10 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-rose-gold/10 flex items-center justify-center mb-6 text-rose-gold">
                  <item.icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Symptom: <span className="font-normal text-rose-gold">{item.symptom}</span></h3>
                <p className="text-gray-600 leading-relaxed font-medium">Diagnosis: <span className="font-normal">{item.diagnosis}</span></p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Gallery */}
      <section className="relative min-h-screen py-24 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading icon={Heart}>Clinical Photology</SectionHeading>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {photos.map((photo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="relative overflow-hidden rounded-3xl group mb-6 break-inside-avoid shadow-sm hover:shadow-2xl border border-white/50"
              >
                <img src={photo.url} alt={photo.title} className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium tracking-wide text-lg">{photo.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Proposal */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-warm-white to-rose-gold/10 z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center w-full max-w-2xl relative z-10 bg-white/70 backdrop-blur-xl p-12 md:p-20 rounded-[3rem] shadow-2xl border border-white"
        >
          {proposalAccepted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="space-y-6"
            >
              <Heart className="w-24 h-24 text-rose-gold mx-auto fill-rose-gold" />
              <h2 className="text-5xl font-serif text-gray-900">She said YES! (Stat)</h2>
              <p className="text-xl text-gray-600">The best prognosis I could have ever hoped for.</p>
            </motion.div>
          ) : (
            <>
              <div className="w-20 h-20 bg-rose-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                <Heart className="text-white fill-white" size={40} />
              </div>
              <h2 className="text-5xl md:text-6xl font-serif text-gray-900 mb-8 leading-tight">
                Will you be my partner, for life?
              </h2>
              <p className="text-xl text-gray-600 mb-12 font-light">
                (Warning: Side effects may include infinite cuddles, spontaneous dancing, and a lifetime of happiness.)
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[100px]">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYesClick}
                  className="px-12 py-4 bg-rose-gold text-white rounded-full text-xl font-medium tracking-wide shadow-lg hover:shadow-xl hover:bg-rose-gold/90 transition-colors w-48"
                >
                  YES!
                </motion.button>

                {/* The "No" button that runs away */}
                <motion.button
                  animate={{ x: noPosition.x, y: noPosition.y }}
                  onHoverStart={handleNoHover}
                  onClick={handleNoHover}
                  className="px-12 py-4 bg-gray-200 text-gray-500 rounded-full text-xl font-medium tracking-wide shadow-sm hover:shadow-md transition-colors w-48 absolute sm:static"
                  style={noPosition.x !== 0 && noPosition.y !== 0 ? { position: 'absolute' } : {}}
                >
                  No Way
                </motion.button>
              </div>
            </>
          )}
        </motion.div>
      </section>
    </div>
  );
}
