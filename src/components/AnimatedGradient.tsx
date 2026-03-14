import React from 'react';
import { motion } from 'framer-motion';

const AnimatedGradient: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="absolute inset-0 bg-off-white/80 z-10"></div>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-15"
        >
          <source src="https://cdn.pixabay.com/video/2022/01/18/104614-666355608_large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Primary Mustard Blob */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] rounded-full bg-mustard/10 blur-[150px] animate-blob"
        style={{ animationDelay: '0s' }}
      />
      
      {/* Secondary Soft Blob */}
      <motion.div
        className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-mustard/5 blur-[120px] animate-blob"
        style={{ animationDelay: '-5s' }}
      />

      {/* Tertiary Accent Blob */}
      <motion.div
        className="absolute top-[20%] right-[5%] w-[40%] h-[40%] rounded-full bg-mustard/8 blur-[100px] animate-blob"
        style={{ animationDelay: '-12s' }}
      />

      {/* Center Blob for depth */}
      <motion.div
        className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-matte-black/5 blur-[90px] animate-blob"
        style={{ animationDelay: '-8s' }}
      />

      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
    </div>
  );
};

export default AnimatedGradient;
