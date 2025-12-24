'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    title: 'Quantum Motor System',
    description: 'Revolutionary electromagnetic propulsion with zero mechanical friction. Experience silent, efficient power that defies conventional limits.',
    specs: ['300kW Peak Power', 'Instant Torque', 'Silent Operation'],
    gradient: 'from-yellow-400 to-orange-500',
    bgGradient: 'from-yellow-400/10 to-orange-500/10'
  },
  {
    title: 'V-9 NeuralMesh AI',
    description: 'Advanced neural network processing for autonomous navigation and predictive safety systems. Your bike thinks ahead.',
    specs: ['Real-time Processing', 'Predictive Analytics', 'Autonomous Mode'],
    gradient: 'from-blue-400 to-purple-500',
    bgGradient: 'from-blue-400/10 to-purple-500/10'
  },
  {
    title: 'Zero-G Suspension',
    description: 'Magnetic levitation technology creates an impossibly smooth ride. Float above the surface with precision control.',
    specs: ['Magnetic Levitation', 'Adaptive Dampening', 'Terrain Mapping'],
    gradient: 'from-green-400 to-cyan-500',
    bgGradient: 'from-green-400/10 to-cyan-500/10'
  }
];

const FeatureReveal = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 20
      }
    }
  };

  return (
    <section 
      id="features"
      ref={containerRef}
      className="min-h-screen bg-black relative overflow-hidden py-32"
    >
      {/* Minimalist background */}
      <div className="absolute inset-0">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-transparent" />
        
        {/* Animated lines */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={controls}
          className="text-center mb-32"
        >
          <motion.div 
            className="inline-block mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="w-2 h-2 bg-accent rounded-full mx-auto mb-4" />
            <span className="text-accent text-sm font-mono tracking-wider uppercase">Innovation</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-thin text-white mb-8 tracking-tight">
            <span className="block mb-2">FUTURE</span>
            <span className="block text-accent font-light">TECHNOLOGY</span>
          </h2>
          
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-8" />
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Revolutionary systems engineered for tomorrow
          </p>
        </motion.div>

        {/* Features List */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="space-y-24"
        >
          {features.map((feature, index) => {
            const isActive = activeCard === index;
            
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative"
                onHoverStart={() => setActiveCard(index)}
                onHoverEnd={() => setActiveCard(null)}
              >
                {/* Feature Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                  {/* Main Content - Left Side */}
                  <div className="lg:col-span-7 space-y-6">
                    <motion.h3 
                      className="text-3xl md:text-4xl font-light text-white mb-4 tracking-wide"
                      animate={{ 
                        color: isActive 
                          ? feature.gradient.includes('yellow') 
                            ? '#fbbf24' 
                            : feature.gradient.includes('blue') 
                              ? '#3b82f6' 
                              : '#22c55e'
                          : '#ffffff'
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {feature.title}
                    </motion.h3>
                    
                    <p className="text-gray-400 leading-relaxed font-light text-lg">
                      {feature.description}
                    </p>
                    
                    {/* Animated line */}
                    <motion.div 
                      className={`h-px bg-gradient-to-r ${
                        feature.gradient.includes('yellow') 
                          ? 'from-yellow-400/50' 
                          : feature.gradient.includes('blue') 
                            ? 'from-blue-400/50' 
                            : 'from-green-400/50'
                      } to-transparent`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  </div>
                  
                  {/* Specs - Right Side */}
                  <div className="lg:col-span-4 lg:col-start-9 space-y-8">
                    <div className="space-y-4">
                      {feature.specs.map((spec, specIndex) => (
                        <motion.div 
                          key={specIndex}
                          className="flex items-center text-sm font-mono"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * specIndex }}
                        >
                          <motion.div 
                            className={`w-1 h-1 rounded-full mr-4 ${
                              feature.gradient.includes('yellow') 
                                ? 'bg-yellow-400' 
                                : feature.gradient.includes('blue') 
                                  ? 'bg-blue-400' 
                                  : 'bg-green-400'
                            }`}
                            animate={{ 
                              scale: isActive ? [1, 1.5, 1] : 1,
                              opacity: isActive ? [0.5, 1, 0.5] : 0.5
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: isActive ? Infinity : 0,
                              delay: specIndex * 0.2
                            }}
                          />
                          <span className="text-gray-300">{spec}</span>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Explore Button */}
                    <motion.div 
                      className="pt-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isActive ? 1 : 0.7 }}
                      transition={{ duration: 0.3 }}
                    >
                      <button className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-mono tracking-wider uppercase">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </motion.div>
                  </div>
                </div>
                
                {/* Separator line */}
                {index < features.length - 1 && (
                  <motion.div 
                    className="mt-24 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureReveal;