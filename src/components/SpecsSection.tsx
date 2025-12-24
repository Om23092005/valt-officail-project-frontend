'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const specs = [
  { label: 'Top Speed', value: '300 km/h', position: 'top-left' },
  { label: 'Battery', value: '87.5 kWh', position: 'top-right' },
  { label: 'AI OS', value: 'V-9 NeuralMesh', position: 'left' },
  { label: 'Range', value: '500 km', position: 'right' },
  { label: 'Charging', value: '15 min (80%)', position: 'bottom-left' },
  { label: 'Weight', value: '1120 kg', position: 'bottom-right' },
  { label: 'Hover Height', value: '0.5 - 1.5 m', position: 'top-center' },
  { label: 'Acceleration', value: '0-100 in 2.8s', position: 'bottom-center' },
];

const SpecsSection = () => {
  return (
    <section id="specs" className="min-h-screen bg-black py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/95 to-black/90" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        
        {/* Animated lines */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-accent/50 w-full"
              style={{ top: `${i * 10}%` }}
              animate={{
                x: ['-100%', '100%'],
                opacity: [0.1, 0.5, 0.1]
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 0.5
              }}
            />
          ))}
          
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i + 10}
              className="absolute w-px bg-accent/50 h-full"
              style={{ left: `${i * 10}%` }}
              animate={{
                y: ['-100%', '100%'],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 20 + i * 1.5,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 0.3
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl cinematic-text text-white mb-6">
            TECHNICAL SPECIFICATIONS
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Engineered to exceed all expectations
          </p>
        </motion.div>
        
        {/* Central car image with surrounding specs */}
        <div className="relative max-w-6xl mx-auto">
          {/* Car image in center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="relative z-10 flex justify-center items-center"
          >
            <div className="relative w-96 h-64 md:w-[500px] md:h-80 lg:w-[600px] lg:h-96">
              <Image
                src="/assets/electric01.png"
                alt="VALT XI Electric Vehicle"
                fill
                className="object-contain filter brightness-110 contrast-110"
                priority
                style={{
                  filter: 'brightness(1.1) contrast(1.1) saturate(1.2)'
                }}
              />
            </div>
          </motion.div>
          
          {/* Specifications positioned around the car */}
          {specs.map((spec, index) => {
            const getPositionClasses = (position: string) => {
              switch (position) {
                case 'top-left':
                  return 'absolute top-0 left-0 md:top-8 md:left-8 lg:top-12 lg:left-16';
                case 'top-right':
                  return 'absolute top-0 right-0 md:top-8 md:right-8 lg:top-12 lg:right-16';
                case 'top-center':
                  return 'absolute top-0 left-1/2 transform -translate-x-1/2 md:-top-4 lg:-top-8';
                case 'left':
                  return 'absolute top-1/2 left-0 transform -translate-y-1/2 md:left-4 lg:left-8';
                case 'right':
                  return 'absolute top-1/2 right-0 transform -translate-y-1/2 md:right-4 lg:right-8';
                case 'bottom-left':
                  return 'absolute bottom-0 left-0 md:bottom-8 md:left-8 lg:bottom-12 lg:left-16';
                case 'bottom-right':
                  return 'absolute bottom-0 right-0 md:bottom-8 md:right-8 lg:bottom-12 lg:right-16';
                case 'bottom-center':
                  return 'absolute bottom-0 left-1/2 transform -translate-x-1/2 md:-bottom-4 lg:-bottom-8';
                default:
                  return '';
              }
            };
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`${getPositionClasses(spec.position)} group cursor-pointer`}
              >
                <div className="relative">
                  {/* Connecting line to car */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-px h-8 bg-gradient-to-b from-accent/50 to-transparent absolute left-1/2 transform -translate-x-1/2 -top-8" />
                  </div>
                  
                  {/* Spec content */}
                  <div className="text-center p-2 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-1 font-mono">
                      {spec.label}
                    </div>
                    <div className="text-sm md:text-base text-white font-bold tracking-wide">
                      {spec.value}
                    </div>
                    {/* Subtle accent line */}
                    <div className="w-8 h-px bg-accent/50 mx-auto mt-1 group-hover:w-12 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          {/* Additional floating elements */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent/10 rounded-full -z-10"
          />
          
          <motion.div
            animate={{
              rotate: -360,
              scale: [1, 0.9, 1]
            }}
            transition={{
              rotate: { duration: 80, repeat: Infinity, ease: 'linear' },
              scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/5 rounded-full -z-10"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;