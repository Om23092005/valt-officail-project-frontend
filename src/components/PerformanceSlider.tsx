'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PerformanceSlider = () => {
  const [speed, setSpeed] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const maxSpeed = 300;
  

  
  // Speed-based effects
  const getSpeedEffects = () => {
    if (speed < 50) return { blur: 0, particles: 0, intensity: 0 };
    if (speed < 150) return { blur: 1, particles: 3, intensity: 0.3 };
    if (speed < 250) return { blur: 2, particles: 6, intensity: 0.6 };
    return { blur: 3, particles: 10, intensity: 1 };
  };
  
  const effects = getSpeedEffects();
  
  return (
    <section id="performance" className="min-h-screen bg-black py-24 relative overflow-hidden">
      {/* Dynamic background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-accent/10 via-transparent to-transparent"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, effects.intensity * 0.3, 0.1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Speed blur effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            filter: `blur(${effects.blur}px)`,
            background: `linear-gradient(90deg, transparent, rgba(255,215,0,${effects.intensity * 0.1}), transparent)`
          }}
          animate={{
            x: speed > 100 ? ['-100%', '100%'] : 0
          }}
          transition={{
            duration: 0.5,
            repeat: speed > 100 ? Infinity : 0,
            ease: 'linear'
          }}
        />
        
        {/* Particle trails */}
        <AnimatePresence>
          {[...Array(effects.particles)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: [0, 1, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1 + Math.random(),
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          ))}
        </AnimatePresence>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl cinematic-text text-white mb-6">
            PERFORMANCE SIMULATION
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the power at your fingertips
          </p>
        </motion.div>
        
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
          {/* Luxury Performance Display */}
          <div className="relative">
            <div className="w-96 h-96 relative">
              {/* Holographic Container */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-900/50 via-black/80 to-gray-900/50 backdrop-blur-xl shadow-2xl">
                
                {/* Central Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {/* Speed Value */}
                  <motion.div
                    className="text-8xl font-thin text-white mb-2 tracking-wider"
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      textShadow: '0 0 30px rgba(255,215,0,0.5)'
                    }}
                    animate={{
                      scale: isActive ? [1, 1.1, 1] : 1,
                      textShadow: [`0 0 30px rgba(255,215,0,${0.5 + effects.intensity * 0.5})`, `0 0 50px rgba(255,215,0,${0.7 + effects.intensity * 0.3})`, `0 0 30px rgba(255,215,0,${0.5 + effects.intensity * 0.5})`]
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {Math.round(speed)}
                  </motion.div>
                  
                  {/* Unit Label */}
                  <div className="text-accent text-lg tracking-[0.3em] font-light mb-6">KM/H</div>
                  
                  {/* Progress Bars */}
                  <div className="w-48 space-y-3">
                    {/* Velocity Bar */}
                    <div className="relative">
                      <div className="text-xs text-gray-400 mb-1 tracking-wider">VELOCITY</div>
                      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-accent via-orange-400 to-red-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(speed / maxSpeed) * 100}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                    
                    {/* Power Bar */}
                    <div className="relative">
                      <div className="text-xs text-gray-400 mb-1 tracking-wider">POWER</div>
                      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(speed / maxSpeed) * 100}%` }}
                          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                        />
                      </div>
                    </div>
                    
                    {/* Efficiency Bar */}
                    <div className="relative">
                      <div className="text-xs text-gray-400 mb-1 tracking-wider">EFFICIENCY</div>
                      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-green-400 via-emerald-400 to-teal-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(20, 100 - (speed / maxSpeed) * 30)}%` }}
                          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Data Points */}
                <div className="absolute top-8 left-8">
                  <motion.div
                    className="text-xs text-gray-400 tracking-wider mb-1"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    PWR OUTPUT
                  </motion.div>
                  <div className="text-accent font-mono text-sm">
                    {Math.round((speed / maxSpeed) * 300)}kW
                  </div>
                </div>
                
                <div className="absolute top-8 right-8">
                  <motion.div
                    className="text-xs text-gray-400 tracking-wider mb-1"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    G-FORCE
                  </motion.div>
                  <div className="text-accent font-mono text-sm">
                    {((speed / maxSpeed) * 2.5).toFixed(1)}g
                  </div>
                </div>
                
                <div className="absolute bottom-8 left-8">
                  <motion.div
                    className="text-xs text-gray-400 tracking-wider mb-1"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    TORQUE
                  </motion.div>
                  <div className="text-accent font-mono text-sm">
                    {Math.round((speed / maxSpeed) * 850)}Nm
                  </div>
                </div>
                
                <div className="absolute bottom-8 right-8">
                  <motion.div
                    className="text-xs text-gray-400 tracking-wider mb-1"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                  >
                    TEMP
                  </motion.div>
                  <div className="text-accent font-mono text-sm">
                    {Math.round(20 + (speed / maxSpeed) * 45)}°C
                  </div>
                </div>
                
                {/* Particle Effects */}
                {speed > 50 && (
                  <div className="absolute inset-0 rounded-full overflow-hidden">
                    {[...Array(Math.floor(effects.intensity * 8))].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-accent rounded-full"
                        initial={{
                          x: Math.random() * 384,
                          y: Math.random() * 384,
                          opacity: 0
                        }}
                        animate={{
                          x: Math.random() * 384,
                          y: Math.random() * 384,
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div className="flex flex-col items-center space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4 cinematic-text">
                VELOCITY CONTROL
              </h3>
              <p className="text-gray-400 mb-8">
                Slide to experience the power
              </p>
            </div>
            
            {/* Slider */}
            <div className="relative w-80">
              <input
                type="range"
                min="0"
                max={maxSpeed}
                value={speed}
                onChange={(e) => {
                  setSpeed(Number(e.target.value));
                  setIsActive(true);
                  setTimeout(() => setIsActive(false), 300);
                }}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #FFD700 0%, #FFD700 ${(speed/maxSpeed)*100}%, #333 ${(speed/maxSpeed)*100}%, #333 100%)`
                }}
              />
              
              {/* Speed indicators */}
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0</span>
                <span>75</span>
                <span>150</span>
                <span>225</span>
                <span>300</span>
              </div>
            </div>
            
            {/* Performance Metrics */}
             <div className="grid grid-cols-2 gap-8 mt-8">
               <motion.div 
                 className="text-center p-8 rounded-[32px] bg-[#e6e7ee] shadow-[9px_9px_16px_rgba(163,177,198,0.6),-9px_-9px_16px_rgba(255,255,255,0.5)] relative"
                 whileHover={{ 
                   scale: 1.02,
                   boxShadow: "6px 6px 12px rgba(163,177,198,0.4), -6px -6px 12px rgba(255,255,255,0.7)"
                 }}
                 whileTap={{ 
                   scale: 0.98,
                   boxShadow: "inset 4px 4px 8px rgba(163,177,198,0.4), inset -4px -4px 8px rgba(255,255,255,0.7)"
                 }}
                 transition={{ duration: 0.2 }}
               >
                 <motion.div 
                   className="text-[#8b9dc3] text-sm uppercase tracking-[0.2em] mb-3 font-semibold"
                   animate={{ opacity: [0.7, 1, 0.7] }}
                   transition={{ duration: 2, repeat: Infinity }}
                 >
                   ACCELERATION
                 </motion.div>
                 <div className="text-[#3c4043] text-3xl font-light">
                   {(speed / 100 * 3.2).toFixed(1)}s
                 </div>
                 <div className="text-xs text-[#8b9dc3] mt-2">0-100 KM/H</div>
               </motion.div>
               <motion.div 
                 className="text-center p-8 rounded-[32px] bg-[#e6e7ee] shadow-[9px_9px_16px_rgba(163,177,198,0.6),-9px_-9px_16px_rgba(255,255,255,0.5)] relative"
                 whileHover={{ 
                   scale: 1.02,
                   boxShadow: "6px 6px 12px rgba(163,177,198,0.4), -6px -6px 12px rgba(255,255,255,0.7)"
                 }}
                 whileTap={{ 
                   scale: 0.98,
                   boxShadow: "inset 4px 4px 8px rgba(163,177,198,0.4), inset -4px -4px 8px rgba(255,255,255,0.7)"
                 }}
                 transition={{ duration: 0.2 }}
               >
                 <motion.div 
                   className="text-[#8b9dc3] text-sm uppercase tracking-[0.2em] mb-3 font-semibold"
                   animate={{ opacity: [0.7, 1, 0.7] }}
                   transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                 >
                   RANGE
                 </motion.div>
                 <div className="text-[#3c4043] text-3xl font-light">
                   {Math.round(650 - (speed / maxSpeed) * 150)}km
                 </div>
                 <div className="text-xs text-[#8b9dc3] mt-2">REMAINING</div>
               </motion.div>
             </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #FFD700;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #FFD700;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }
      `}</style>
    </section>
  );
};

export default PerformanceSlider;