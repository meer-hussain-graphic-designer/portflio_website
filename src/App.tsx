/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import PortfolioPage from './pages/PortfolioPage';
import LiquidMaskImage from './components/LiquidMaskImage';
import AnimatedGradient from './components/AnimatedGradient';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Youtube, 
  Facebook, 
  ArrowRight,
  FileText,
  ExternalLink,
  Download,
  ArrowLeft,
  MessageCircle
} from 'lucide-react';

// --- Components ---

const DynamicDate = () => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = time.toLocaleDateString('en-GB', { 
    day: 'numeric', 
    month: 'short', 
    year: '2-digit' 
  });
  
  const formattedTime = time.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  return (
    <span className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 bg-mustard rounded-full animate-pulse"></span>
      Meer HP, {formattedDate} • {formattedTime}
    </span>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/#services' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass-nav' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-matte-black rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-off-white rounded-full translate-x-1"></div>
          </div>
          <span className="font-bold text-xl tracking-tighter">MH</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className={`text-sm font-medium uppercase tracking-widest hover:text-mustard transition-colors relative group ${location.pathname === link.href ? 'text-mustard' : ''}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-mustard transition-all duration-300 group-hover:w-full ${location.pathname === link.href ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4 text-xs font-medium opacity-60">
          <DynamicDate />
          <img 
            src="/images/profile-photo.jpg" 
            alt="Profile" 
            className="w-8 h-8 rounded-full grayscale border border-matte-black/10 object-cover"
          />
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-matte-black"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-matte-black z-[60] flex flex-col p-12"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="text-off-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-bold text-off-white hover:text-mustard transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto flex gap-6">
              <a href="https://www.instagram.com/meer_hussain_9t?igsh=MXc5MWVwMThrcTc4dg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
                <Instagram className="text-off-white/50 hover:text-mustard cursor-pointer" />
              </a>
              <a href="https://x.com/PanhwarMh12" target="_blank" rel="noopener noreferrer">
                <Twitter className="text-off-white/50 hover:text-mustard cursor-pointer" />
              </a>
              <a href="https://www.facebook.com/share/1C9deo8Kdd/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
                <Facebook className="text-off-white/50 hover:text-mustard cursor-pointer" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, 50]);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const springConfig = { damping: 25, stiffness: 200 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;

    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden section-gradient">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-7 z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-hero mb-8">
              Meer<br />Hussain
            </h1>
            <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
              <div className="max-w-xl">
                {[
                  "I am a designer who loves bringing ideas to life through clear and engaging visual storytelling. I work well with different teams and clients, and my biggest strength is how easily I connect and collaborate with others.",
                  "I believe great design comes from strong teamwork.",
                  "I am always eager to learn, follow the latest design trends, and take on new challenges to grow in my career."
                ].map((text, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
                    className="text-base md:text-lg leading-relaxed opacity-70 mb-4 last:mb-0 border-l-2 border-mustard/30 pl-6 hover:border-mustard transition-colors duration-500"
                  >
                    {text}
                  </motion.p>
                ))}
              </div>
              <div className="flex gap-4 pb-2">
                {[
                  { id: 'ig', href: 'https://www.instagram.com/meer_hussain_9t?igsh=MXc5MWVwMThrcTc4dg%3D%3D&utm_source=qr' },
                  { id: 'fb', href: 'https://www.facebook.com/share/1C9deo8Kdd/?mibextid=wwXIfr' },
                  { id: 'x', href: 'https://x.com/PanhwarMh12' }
                ].map((social) => (
                  <a 
                    key={social.id} 
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-matte-black/20 flex items-center justify-center text-xs font-bold uppercase hover:bg-matte-black hover:text-off-white transition-all cursor-pointer"
                  >
                    {social.id}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 mt-20">
              <div>
                <span className="text-5xl font-bold block mb-2">+250k</span>
                <span className="text-xs uppercase tracking-widest opacity-60">Videos that reaching a wide audience and give lasting impression</span>
              </div>
              <div>
                <span className="text-5xl font-bold block mb-2">+800k</span>
                <span className="text-xs uppercase tracking-widest opacity-60">Hours watched, engaging storytelling that captivates viewers</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Visuals */}
        <div className="lg:col-span-5 relative perspective-1000">
          <motion.div 
            style={{ 
              y: y1,
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformStyle: "preserve-3d"
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative z-10 rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl cursor-pointer group"
          >
            <LiquidMaskImage 
              frontImage="/images/herosection_img.png"
              backImage="/images/herosection_img.png"
              radius={40}
              size={0.4}
              strength={1.0}
              swirl={3.0}
              edgeGrain={0.08}
              parallaxAmount={30}
              className="w-full h-full"
            />

            <div className="absolute bottom-10 left-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 z-20">
               <div className="bg-mustard p-4 rounded-full shadow-lg">
                  <ArrowUpRight size={32} className="text-matte-black" />
               </div>
            </div>
          </motion.div>


          <div className="absolute -top-10 -right-10 w-64 h-64 bg-mustard rounded-[60px] -z-10 opacity-20 blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-matte-black/5 rounded-full -z-10"></div>
        </div>
      </div>
      
      {/* Marquee Background */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap opacity-[0.15] pointer-events-none select-none">
        <div className="text-[20vw] font-bold uppercase leading-none inline-block animate-marquee text-matte-black">
          about . about . about . about . about . about . about . about .
        </div>
      </div>
    </section>
  );
};

const ProjectShowcaseModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    { 
      id: 1, 
      title: 'Featured Work Portfolio', 
      description: 'A comprehensive showcase of my design projects and creative process.',
      thumbnail: '/images/brand-identity.png', 
      fileUrl: 'https://drive.google.com/file/d/1waCEprw2pLIaygPbSW9LlWXHdNFK689C/view?usp=sharing',
      previewUrl: 'https://drive.google.com/file/d/1waCEprw2pLIaygPbSW9LlWXHdNFK689C/preview',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1waCEprw2pLIaygPbSW9LlWXHdNFK689C'
    },
    { 
      id: 2, 
      title: 'Visual Design Collection', 
      description: 'A curated selection of my latest visual design and branding work.',
      thumbnail: '/images/design-tools.jpg', 
      fileUrl: 'https://drive.google.com/file/d/1-auaMZ_8OHk02dGfVVk18GAh_kPkmaZ6/view?usp=sharing',
      previewUrl: 'https://drive.google.com/file/d/1-auaMZ_8OHk02dGfVVk18GAh_kPkmaZ6/preview',
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1-auaMZ_8OHk02dGfVVk18GAh_kPkmaZ6'
    },
  ];

  const handleClose = () => {
    setSelectedProject(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-matte-black/95 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-charcoal w-full max-w-6xl h-[90vh] rounded-[40px] overflow-hidden relative flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-10 border-b border-off-white/10 flex justify-between items-center bg-charcoal z-20">
              <div className="flex items-center gap-4">
                {selectedProject && (
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="w-10 h-10 rounded-full bg-off-white/10 flex items-center justify-center text-off-white hover:bg-mustard hover:text-matte-black transition-all"
                  >
                    <ArrowLeft size={20} />
                  </button>
                )}
                <div>
                  <h2 className="text-2xl md:text-4xl font-bold text-off-white">
                    {selectedProject ? selectedProject.title : 'Project Showcase'}
                  </h2>
                  {!selectedProject && <p className="text-off-white/50 text-sm mt-1">Explore my detailed project documentation.</p>}
                </div>
              </div>
              <div className="flex items-center gap-4">
                {selectedProject && (
                  <a 
                    href={selectedProject.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full bg-mustard text-matte-black font-bold uppercase tracking-widest text-xs hover:bg-off-white transition-all"
                  >
                    <ExternalLink size={16} /> Open Original
                  </a>
                )}
                <button 
                  onClick={handleClose}
                  className="w-10 h-10 rounded-full bg-off-white/10 flex items-center justify-center text-off-white hover:bg-mustard hover:text-matte-black transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 relative bg-matte-black/20 overflow-hidden">
              <AnimatePresence mode="wait">
                {selectedProject ? (
                  <motion.div
                    key="viewer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute inset-0 w-full h-full bg-charcoal flex flex-col items-center justify-center"
                  >
                    {/* Loading Spinner Behind PDF */}
                    <div className="absolute inset-0 flex items-center justify-center -z-10">
                      <div className="w-8 h-8 border-4 border-mustard border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    
                    <object 
                      data={selectedProject.previewUrl} 
                      type="application/pdf"
                      className="w-full h-full z-10 bg-off-white"
                    >
                      <iframe 
                        src={selectedProject.previewUrl} 
                        className="w-full h-full border-none bg-off-white"
                        title={selectedProject.title}
                      >
                        <div className="flex flex-col items-center justify-center h-full bg-charcoal text-off-white p-8 text-center">
                          <p className="mb-6 opacity-60 max-w-md">This file is large and may take a moment to load, or Google Drive may restrict the preview.</p>
                          <div className="flex flex-col md:flex-row gap-4">
                            <a href={selectedProject.fileUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-mustard text-matte-black rounded-full font-bold uppercase tracking-widest text-xs hover:bg-off-white transition-all">
                              View on Google Drive
                            </a>
                            <a href={selectedProject.downloadUrl} download className="px-8 py-3 bg-off-white/10 text-off-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-off-white hover:text-matte-black transition-all">
                              Download PDF
                            </a>
                          </div>
                        </div>
                      </iframe>
                    </object>
                  </motion.div>
                ) : (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="absolute inset-0 w-full h-full overflow-y-auto p-8 md:p-12"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                      {projects.map((project) => (
                      <motion.div 
                        key={project.id}
                        whileHover={{ y: -10 }}
                        onClick={() => setSelectedProject(project)}
                        className="group cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-matte-black shadow-2xl">
                          <img 
                            src={project.thumbnail} 
                            alt={project.title}
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-matte-black/40 backdrop-blur-sm">
                            <div className="flex gap-4">
                              <div className="px-6 py-3 rounded-full bg-mustard text-matte-black font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                                <FileText size={16} /> View Project
                              </div>
                            </div>
                          </div>
                          <div className="absolute top-4 left-4">
                            <div className="bg-mustard text-matte-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                              PDF PREVIEW
                            </div>
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold text-off-white mb-2 group-hover:text-mustard transition-colors">{project.title}</h3>
                        <p className="text-sm text-off-white/40 leading-relaxed">{project.description}</p>
                      </motion.div>
                    ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {!selectedProject && (
              <div className="p-6 bg-charcoal border-t border-off-white/10 flex justify-center">
                <p className="text-off-white/30 text-[10px] uppercase tracking-[0.2em]">Select a project to view details</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const About = () => {
  const [showShowcase, setShowShowcase] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-200, 200], [10, -10]);
  const rotateY = useTransform(mouseX, [-200, 200], [-10, 10]);

  const springConfig = { damping: 20, stiffness: 150 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section id="about" className="bg-off-white text-matte-black py-32 md:py-48 relative overflow-hidden section-gradient">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: springRotateX,
              rotateY: springRotateY,
              perspective: 1000,
              transformStyle: "preserve-3d"
            }}
            className="relative mb-16 cursor-pointer group"
          >
            <div className="w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-matte-black/5 shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-105">
              <motion.img 
                src="/images/graphicdesigner_img.png" 
                alt="Meer Hussain - Graphic Designer" 
                style={{
                  x: useTransform(mouseX, [-200, 200], [10, -10]),
                  y: useTransform(mouseY, [-200, 200], [10, -10]),
                  scale: 1.1
                }}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            
            {/* Abstract Shapes */}
            <div className="absolute top-0 left-0 w-full h-full animate-spin-slow opacity-20 pointer-events-none">
               {[...Array(12)].map((_, i) => (
                 <motion.div 
                   key={i} 
                   style={{
                     rotate: i * 30,
                     scaleY: useTransform(mouseX, [-200, 200], [0.8, 1.2])
                   }}
                   className="absolute top-1/2 left-1/2 w-1 h-48 bg-matte-black/10 origin-bottom"
                   initial={{ transform: `translate(-50%, -100%)` }}
                 ></motion.div>
               ))}
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-5xl md:text-7xl mb-8 text-mustard">Graphic Designer</h2>
            <p className="text-lg md:text-xl opacity-70 leading-relaxed mb-12">
              Based in the intersection of technology and art, I craft visual experiences that challenge perception. My work is a dialogue between the raw emotion of the human experience and the precision of modern digital aesthetics.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowShowcase(true)}
              className="px-10 py-4 bg-mustard text-matte-black rounded-full font-bold uppercase tracking-widest hover:bg-off-white transition-all shadow-lg hover:shadow-mustard/20"
            >
              Project Showcase
            </motion.button>
          </motion.div>
        </div>
      </div>

      <ProjectShowcaseModal isOpen={showShowcase} onClose={() => setShowShowcase(false)} />

      {/* Background Graphics */}
    </section>
  );
};

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    { id: 1, title: 'Brand Identity Mockup', category: 'Graphic Design', year: '2024', img: '/images/brand-identity.png', size: 'large' },
    { id: 2, title: 'Minimalist Logo Design', category: 'Graphic Design', year: '2023', img: '/images/logo-design.png', size: 'small' },
    { id: 3, title: 'Social Media Campaign', category: 'Graphic Design', year: '2024', img: '/images/social-media-campaign.png', size: 'small' },
    { id: 5, title: 'UI/UX Dashboard', category: 'Graphic Design', year: '2024', img: '/images/ui-ux-dashboard.png', size: 'large' },
    { id: 6, title: 'Eco Packaging Design', category: 'Graphic Design', year: '2023', img: '/images/eco-packaging.png', size: 'small' },
    { id: 14, title: 'Typography Poster', category: 'Graphic Design', year: '2024', img: '/images/typography-poster.png', size: 'small' },
    { id: 17, title: 'Magazine Layout', category: 'Graphic Design', year: '2023', img: '/images/magazine-layout.jpg', size: 'large' },
    { id: 20, title: '3D Abstract Art', category: 'Graphic Design', year: '2024', img: '/images/3d-abstract-art.jpg', video: 'https://streamable.com/e/3g2fli', size: 'small' },
    { id: 23, title: 'Motion Graphics Frame', category: 'Graphic Design', year: '2023', img: '/images/motion-graphics.jpg', size: 'small' },
  ];

  return (
    <section id="portfolio" className="py-32 md:py-48 bg-off-white section-gradient">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-20">
          <h2 className="text-section-title">portfolio</h2>
          <div className="hidden md:block text-right">
             <p className="text-sm uppercase tracking-widest opacity-50 mb-2">Selected Works</p>
             <p className="text-sm font-bold">2021 — 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedProject(project)}
              className={`group relative rounded-[32px] overflow-hidden cursor-pointer portfolio-card-hover ${project.size === 'mustard' ? 'bg-mustard' : 'bg-white'}`}
            >
              <div className={`aspect-square relative ${project.size === 'mustard' ? 'p-12' : ''}`}>
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${project.size === 'mustard' ? 'rounded-2xl' : ''}`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-matte-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="text-off-white">
                    <p className="text-xs uppercase tracking-widest mb-1">{project.category} — {project.year}</p>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link 
            to="/portfolio" 
            className="group flex items-center gap-4 px-10 py-5 bg-matte-black text-off-white rounded-full font-bold uppercase tracking-widest hover:bg-mustard hover:text-matte-black transition-all"
          >
            View Full Gallery <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

      {/* Image/Video Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12 bg-matte-black/90 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute -top-12 right-0 md:-right-12 text-off-white hover:text-mustard transition-colors p-2"
              >
                <X size={32} />
              </button>
              {selectedProject.video ? (
                <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                  <iframe
                    src={selectedProject.video}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen
                    allow="autoplay"
                    className="w-full h-full"
                  ></iframe>
                </div>
              ) : (
                <img 
                  src={selectedProject.img} 
                  alt="Selected project" 
                  className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = () => {
  const services = [
    { id: '01', title: 'Brand Identity', description: 'Crafting unique visual languages that resonate with your audience.' },
    { id: '02', title: 'UI/UX Design', description: 'Designing intuitive digital interfaces for web and mobile platforms.' },
    { id: '03', title: 'Visual Content', description: 'Creating high-impact photography and motion graphics for brands.' },
    { id: '04', title: 'Art Direction', description: 'Strategic creative leadership to bring your vision to life.' },
    { id: '05', title: 'Corporate Branding', description: 'Comprehensive branding solutions for established enterprises.' },
    { id: '06', title: 'Print Design', description: 'High-quality tangible assets from business cards to billboards.' },
    { id: '07', title: 'Digital Design', description: 'Engaging digital experiences across all screen sizes.' },
    { id: '08', title: 'Marketing Design', description: 'Strategic visuals designed to convert and grow your business.' },
    { id: '09', title: 'Advertising Design', description: 'Compelling ad creative for digital and traditional media.' },
    { id: '10', title: 'Packaging Design', description: 'Innovative product packaging that stands out on the shelf.' },
    { id: '11', title: 'Publication Design', description: 'Layout and design for magazines, books, and annual reports.' },
    { id: '12', title: 'Social Media Design', description: 'Dynamic content tailored for all major social platforms.' },
  ];

  return (
    <section id="services" className="py-32 md:py-48 section-gradient bg-off-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-20 overflow-hidden">
           <div className="text-[10vw] font-bold uppercase leading-none whitespace-nowrap opacity-20 animate-marquee-slow text-matte-black">
             services . services . services . services .
           </div>
        </div>

        <div className="flex flex-col">
          {services.map((service) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group border-b border-matte-black/10 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-matte-black/5 px-4 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-8">
                <span className="text-xs font-bold opacity-30 mt-2">{service.id}</span>
                <div className="flex flex-col">
                  <h3 className="text-3xl md:text-5xl font-bold italic group-hover:text-mustard transition-colors">{service.title}</h3>
                  <p className="text-sm opacity-50 mt-2 max-w-md">{service.description}</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
                <a 
                  href="#contact"
                  className="px-8 py-3 border border-matte-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-matte-black hover:text-off-white transition-all text-center"
                >
                  Inquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 md:py-48 bg-off-white text-matte-black section-gradient relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
        <div>
          <h2 className="text-section-title mb-8">let's create<br />together</h2>
          <p className="text-xl opacity-80 mb-12 max-w-md">
            Have a project in mind or just want to say hello? Drop a message and let's start a conversation.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-widest opacity-60">Email</p>
              <a href="mailto:panhwarmh34@gmail.com" className="text-2xl md:text-3xl font-bold hover:text-mustard transition-colors">panhwarmh34@gmail.com</a>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-widest opacity-60">Whatsapp</p>
              <a href="https://wa.me/923180132989" target="_blank" rel="noopener noreferrer" className="text-2xl md:text-3xl font-bold hover:text-mustard transition-colors flex items-center gap-3">
                <MessageCircle size={28} className="text-mustard" />
                +92-3180132989
              </a>
            </div>
            <p className="text-lg opacity-60 mt-4">Available for worldwide collaborations</p>
          </div>
        </div>

        <div className="bg-matte-black/5 p-8 md:p-12 rounded-[40px] border border-matte-black/10">
          <form className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest opacity-60">Your Name</label>
                <input type="text" className="bg-transparent border-b border-matte-black/20 py-2 focus:border-mustard outline-none transition-colors" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest opacity-60">Email Address</label>
                <input type="email" className="bg-transparent border-b border-matte-black/20 py-2 focus:border-mustard outline-none transition-colors" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest opacity-60">Your Message</label>
              <textarea rows={4} className="bg-transparent border-b border-matte-black/20 py-2 focus:border-mustard outline-none transition-colors resize-none"></textarea>
            </div>
            <button className="mt-4 py-5 bg-matte-black text-off-white rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-mustard hover:text-matte-black transition-all">
              Send Message <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-matte-black text-off-white border-t border-off-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-off-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-matte-black rounded-full translate-x-1"></div>
          </div>
          <span className="font-bold text-xl tracking-tighter">MH</span>
        </div>

        <div className="flex gap-8 text-sm uppercase tracking-widest opacity-60">
          <a href="#" className="hover:text-mustard transition-colors">Home</a>
          <a href="#about" className="hover:text-mustard transition-colors">About</a>
          <a href="#portfolio" className="hover:text-mustard transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-mustard transition-colors">Contact</a>
        </div>

        <div className="flex gap-6">
          <a href="https://www.instagram.com/meer_hussain_9t?igsh=MXc5MWVwMThrcTc4dg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
            <Instagram className="opacity-40 hover:opacity-100 hover:text-mustard transition-all cursor-pointer" />
          </a>
          <a href="https://x.com/PanhwarMh12" target="_blank" rel="noopener noreferrer">
            <Twitter className="opacity-40 hover:opacity-100 hover:text-mustard transition-all cursor-pointer" />
          </a>
          <a href="https://www.facebook.com/share/1C9deo8Kdd/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
            <Facebook className="opacity-40 hover:opacity-100 hover:text-mustard transition-all cursor-pointer" />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-off-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] opacity-30">
        <p>© 2026 MEER HUSSAIN. ALL RIGHTS RESERVED.</p>
        <p>DESIGNED BY Meer</p>
      </div>

      <div className="mt-20 overflow-hidden pointer-events-none select-none">
         <div className="text-[25vw] font-bold uppercase leading-none opacity-[0.02] whitespace-nowrap animate-marquee">
           vidéaste . vidéaste . vidéaste . vidéaste .
         </div>
      </div>
    </footer>
  );
};

const GradientTouch = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 200 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveMouse);
    return () => window.removeEventListener('mousemove', moveMouse);
  }, []);

  return (
    <motion.div
      className="gradient-touch"
      style={{
        x: cursorX,
        y: cursorY,
      }}
    />
  );
};

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      setRipples(prev => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }]);
    };
    
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA';
      
      setIsHovered(isInteractive);
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <>
      <motion.div
        className="hidden lg:flex fixed top-0 left-0 w-8 h-8 border-2 border-mustard rounded-full pointer-events-none z-[100] mix-blend-difference items-center justify-center"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isClicked ? 0.8 : isHovered ? 2.5 : 1,
        }}
      >
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="w-1 h-1 bg-mustard rounded-full"
            />
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-1 h-1 bg-mustard rounded-full pointer-events-none z-[101] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Ripple Effects */}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            initial={{ opacity: 0.5, scale: 0 }}
            animate={{ opacity: 0, scale: 4 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 w-10 h-10 border border-mustard rounded-full pointer-events-none z-[99] mix-blend-difference"
            style={{
              left: ripple.x,
              top: ripple.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </>
  );
};

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Contact />
    </>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative lg:cursor-none">
        <AnimatedGradient />
        <GradientTouch />
        <CustomCursor />
        
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Routes>
        <Footer />

        {/* Global Animations */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
          .animate-marquee-slow {
            animation: marquee 60s linear infinite;
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }
        `}} />
      </div>
    </Router>
  );
}
