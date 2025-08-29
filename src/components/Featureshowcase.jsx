import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const features = [
  {
    id: 1,
    title: "Dynamic Island",
    description: "The Dynamic Island bubbles up alerts and Live Activities — so you don't miss them while you're doing something else. You can see when your ride is arriving, track your next flight, or follow the big game.",
    image: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800",
    point: "Interactive notifications that adapt to your needs"
  },
  {
    id: 2,
    title: "48MP Main Camera",
    description: "The Main camera shoots in super-high resolution. So it's easier than ever to take standout photos with amazing detail — from everyday moments to studio-quality portraits.",
    image: "https://images.pexels.com/photos/1034653/pexels-photo-1034653.jpeg?auto=compress&cs=tinysrgb&w=800",
    point: "Professional-quality photos with incredible detail"
  },
  {
    id: 3,
    title: "Action Mode",
    description: "Action mode delivers incredibly smooth-looking video that adjusts to significant shakes, motion, and vibrations — even when it's handheld.",
    image: "https://images.pexels.com/photos/342103/pexels-photo-342103.jpeg?auto=compress&cs=tinysrgb&w=800",
    point: "Cinematic stabilization for smooth video"
  },
  {
    id: 4,
    title: "All-Day Battery Life",
    description: "iPhone delivers incredible all-day battery life. Stream video, play intensive games, and do everything you love without worrying about running out of power.",
    image: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800",
    point: "Power that lasts from morning to night"
  },
  {
    id: 5,
    title: "A17 Pro Chip",
    description: "The most powerful chip in a smartphone delivers incredible performance. Whether you're gaming, creating, or multitasking — everything feels fluid and responsive.",
    image: "https://images.pexels.com/photos/1841841/pexels-photo-1841841.jpeg?auto=compress&cs=tinysrgb&w=800",
    point: "Next-level performance for everything you do"
  }
];

const FeatureShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const [hasStartedScrollSequence, setHasStartedScrollSequence] = useState(false);
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          setIsSticky(true);
          setHasStartedScrollSequence(true);
        } else if (hasStartedScrollSequence && entry.boundingClientRect.top > 0) {
          setIsSticky(false);
        }
      },
      { threshold: [0.5, 0.8] }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStartedScrollSequence]);

  useEffect(() => {
    if (!isSticky) return;

    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      const newFeatureIndex = Math.min(Math.floor(progress * features.length), features.length - 1);
      
      if (newFeatureIndex !== activeFeature) {
        setActiveFeature(newFeatureIndex);
      }

      // Exit sticky mode after last feature
      if (progress >= 0.95) {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSticky, activeFeature]);

  const nextFeature = () => {
    setActiveFeature((prev) => (prev + 1) % features.length);
  };

  const prevFeature = () => {
    setActiveFeature((prev) => (prev - 1 + features.length) % features.length);
  };

  const currentFeature = features[activeFeature];

  return (
    <>
      <div ref={containerRef} className="h-[500vh]">
        <div 
          ref={sectionRef}
          className={`${isSticky ? 'fixed top-0 left-0 w-full' : 'relative'} h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 z-10`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 h-full items-center">
              {/* Left Side - iPhone Mockup and Content */}
              <div className="flex flex-col lg:flex-row items-center lg:items-center space-y-6 lg:space-y-0 lg:space-x-8 order-1 lg:order-1">
                {/* Content - Heading, Text, Arrows */}
                <div className="flex flex-col items-center lg:items-start space-y-6 lg:flex-1">
                  <div className="text-center lg:text-left max-w-md space-y-4">
                    <AnimatePresence mode="wait">
                      <motion.h2
                        key={`title-${currentFeature.id}`}
                        className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                      >
                        {currentFeature.title}
                      </motion.h2>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`desc-${currentFeature.id}`}
                        className="text-gray-600 text-lg leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                      >
                        {currentFeature.description}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex space-x-4">
                    <motion.button
                      onClick={prevFeature}
                      className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </motion.button>
                    
                    <motion.button
                      onClick={nextFeature}
                      className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ChevronRight className="w-6 h-6 text-gray-700" />
                    </motion.button>
                  </div>
                </div>

                {/* iPhone Mockup */}
                <motion.div 
                  className="relative w-80 h-96 lg:w-80 lg:h-96 flex-shrink-0"
                  layout
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <motion.div 
                    className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl bg-black p-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentFeature.id}
                        src={currentFeature.image}
                        alt={currentFeature.title}
                        className="w-full h-full object-cover rounded-[2.5rem]"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      />
                    </AnimatePresence>
                  </motion.div>
                  
                  {/* iPhone notch overlay */}
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-10"></div>
                </motion.div>
              </div>

              {/* Right Side - Feature List */}
              <div className="space-y-1 order-2 lg:order-2">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.id}
                    className={`relative cursor-pointer p-6 rounded-2xl transition-all duration-300 ${
                      activeFeature === index 
                        ? 'bg-blue-50 border-l-4 border-blue-500' 
                        : 'hover:bg-gray-50 border-l-4 border-transparent'
                    }`}
                    onClick={() => setActiveFeature(index)}
                    whileHover={{ x: activeFeature === index ? 0 : 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Blue indicator */}
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-full"
                      initial={false}
                      animate={{ 
                        opacity: activeFeature === index ? 1 : 0,
                        scaleY: activeFeature === index ? 1 : 0.3
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    
                    <div className="flex items-start space-x-4">
                      <motion.div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                          activeFeature === index
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                        animate={{ 
                          scale: activeFeature === index ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {index + 1}
                      </motion.div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-semibold text-lg transition-colors duration-300 ${
                          activeFeature === index ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 mt-1 leading-relaxed">
                          {feature.point}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Spacer for normal content after showcase */}
      <div className="h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Scrolling</h2>
          <p className="text-xl text-gray-600">Normal content resumes here</p>
        </div>
      </div>
    </>
  );
};

export default FeatureShowcase;