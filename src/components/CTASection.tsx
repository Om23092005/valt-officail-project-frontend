'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden py-24">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent" />
        
        {/* Animated light rays */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-full h-1 bg-accent/10"
              style={{
                transformOrigin: 'left center',
                rotate: i * 36
              }}
              animate={{
                opacity: [0.05, 0.2, 0.05],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <h2 className="text-5xl md:text-7xl cinematic-text text-white mb-6">
            SECURE YOUR VALT XI TODAY
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join the revolution in personal transportation. Be among the first to experience the future of motion.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <Button className="glow-button px-16 py-8 text-xl font-semibold">
              JOIN WAITLIST
            </Button>
          </motion.div>
          
          <p className="text-gray-400 text-sm">
            Limited first-run production. Ships 2026.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-accent/20">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">94%</div>
              <div className="text-gray-400 text-sm">RESERVATION CAPACITY</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">42</div>
              <div className="text-gray-400 text-sm">DAYS UNTIL NEXT PRICE INCREASE</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">3,500+</div>
              <div className="text-gray-400 text-sm">WAITLIST MEMBERS</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;