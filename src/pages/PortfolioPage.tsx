import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  { id: 1, title: 'Brand Identity Mockup', category: 'Graphic Design', year: '2024', img: '/images/brand-identity.png', size: 'large' },
  { id: 2, title: 'Minimalist Logo Design', category: 'Graphic Design', year: '2023', img: '/images/logo-design.png', size: 'small' },
  { id: 3, title: 'Social Media Campaign', category: 'Graphic Design', year: '2024', img: '/images/social-media-campaign.png', size: 'small' },
  { id: 5, title: 'UI/UX Dashboard', category: 'Graphic Design', year: '2024', img: '/images/ui-ux-dashboard.png', size: 'large' },
  { id: 6, title: 'Eco Packaging Design', category: 'Graphic Design', year: '2023', img: '/images/eco-packaging.png', size: 'small' },
  { id: 7, title: 'YouTube Thumbnail Kit', category: 'Graphic Design', year: '2024', img: '/images/youtube-thumbnail.jpg', size: 'small' },
  { id: 8, title: 'Event Flyer Design', category: 'Graphic Design', year: '2023', img: '/images/event-flyer.jpg', size: 'large' },
  { id: 9, title: 'Corporate Stationery', category: 'Graphic Design', year: '2024', img: '/images/corporate-stationery.jpg', size: 'small' },
  { id: 10, title: 'Urban Photography', category: 'Photography', year: '2023', img: '/images/urban-photo.jpg', size: 'small' },
  { id: 11, title: 'Abstract Visual Art', category: 'Visual Art', year: '2024', img: '/images/abstract-visual-art.jpg', size: 'large' },
  { id: 12, title: 'Portrait Study', category: 'Photography', year: '2023', img: '/images/portrait-study.jpg', size: 'small' },
  { id: 13, title: 'Digital Illustration', category: 'Visual Art', year: '2024', img: '/images/digital-illustration2.jpg', size: 'small' },
  { id: 14, title: 'Typography Poster', category: 'Graphic Design', year: '2024', img: '/images/typography-poster.png', size: 'large' },
  { id: 15, title: 'Minimalist Business Card', category: 'Graphic Design', year: '2023', img: '/images/business-card.jpg', size: 'small' },
  { id: 16, title: 'App Icon Set', category: 'Graphic Design', year: '2024', img: '/images/app-icons.jpg', size: 'small' },
  { id: 17, title: 'Magazine Layout', category: 'Graphic Design', year: '2023', img: '/images/magazine-layout.jpg', size: 'large' },
  { id: 18, title: 'Brand Pattern Design', category: 'Graphic Design', year: '2024', img: '/images/brand-pattern.jpg', size: 'small' },
  { id: 19, title: 'Infographic Design', category: 'Graphic Design', year: '2023', img: '/images/infographic.jpg', size: 'small' },
  { id: 20, title: '3D Abstract Art', category: 'Graphic Design', year: '2024', img: '/images/3d-abstract-art.jpg', video: 'https://streamable.com/e/3g2fli', size: 'large' },
  { id: 21, title: 'Vinyl Record Cover', category: 'Graphic Design', year: '2023', img: '/images/vinyl-record.jpg', size: 'small' },
  { id: 22, title: 'Vector Illustration', category: 'Graphic Design', year: '2024', img: '/images/vector-illustration.jpg', size: 'small' },
  { id: 23, title: 'Motion Graphics Frame', category: 'Graphic Design', year: '2023', img: '/images/motion-graphics.jpg', size: 'large' },
];


const PortfolioPage = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Graphic Design', 'Photography', 'Visual Art'];
  
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-off-white pt-32 pb-20 section-gradient">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-mustard transition-all mb-4 group">
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back to Home
            </Link>
            <h1 className="text-section-title">full gallery</h1>
          </div>
          <div className="text-right">
            <p className="text-sm uppercase tracking-widest opacity-50 mb-2">Graphic Designer Portfolio</p>
            <p className="text-sm font-bold">2021 — 2026</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-8 py-3 rounded-full text-sm uppercase tracking-widest font-bold transition-all duration-300 ${
                activeFilter === category 
                  ? 'bg-matte-black text-off-white' 
                  : 'bg-white text-matte-black hover:bg-mustard'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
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
          </AnimatePresence>
        </motion.div>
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
    </div>
  );
};

export default PortfolioPage;
