import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function MemorySlideshow({ onNext }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const memories = [
        {
            image: '/images/memory1.jpg',
            caption: 'Our first date - the day that changed everything',
            message: 'I fell in love with your smile that day'
        },
        {
            image: '/images/memory2.jpg',
            caption: 'That magical sunset we watched together',
            message: 'Your beauty takes my breath away every single day'
        },
        {
            image: '/images/memory3.jpg',
            caption: 'Your beautiful smile that lights up my world',
            message: 'You are my sunshine on cloudy days'
        }
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % memories.length);
        }, 4000); // Change slide every 4 seconds

        return () => clearInterval(timer);
    }, [isAutoPlaying, memories.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % memories.length);
        setIsAutoPlaying(false);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + memories.length) % memories.length);
        setIsAutoPlaying(false);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
        setIsAutoPlaying(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center z-10 w-full h-full max-w-4xl mx-auto px-4"
        >
            {/* Main Slideshow Container */}
            <div className="relative w-full max-w-2xl aspect-[4/3] mb-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
                    >
                        {/* Actual image with fallback */}
                        <img
                            src={memories[currentSlide].image}
                            alt={memories[currentSlide].caption}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextElementSibling.style.display = 'flex';
                            }}
                            onLoad={(e) => {
                                e.target.style.display = 'block';
                                e.target.nextElementSibling.style.display = 'none';
                            }}
                        />

                        {/* Placeholder for when image doesn't exist or fails to load */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-purple-600/20 items-center justify-center hidden">
                            <div className="text-center text-white/60">
                                <Heart className="w-16 h-16 mx-auto mb-4 text-pink-300" />
                                <p className="text-sm">Add your photo here</p>
                                <p className="text-xs mt-1">/images/memory{currentSlide + 1}.jpg</p>
                            </div>
                        </div>

                        {/* Overlay with message */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-lg md:text-xl font-medium mb-2"
                            >
                                {memories[currentSlide].message}
                            </motion.p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Slide Indicators */}
            <div className="flex space-x-2 mb-8">
                {memories.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                                ? 'bg-pink-400 scale-125'
                                : 'bg-white/40 hover:bg-white/60'
                        }`}
                    />
                ))}
            </div>

            {/* Continue Button */}
            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={onNext}
                className="flex items-center gap-2 bg-pink-600/20 border border-pink-500/50 text-pink-100 px-8 py-4 rounded-full font-medium backdrop-blur-md transition-colors hover:bg-pink-600/40"
            >
                Continue to my letter <ChevronRight className="w-5 h-5" />
            </motion.button>

            {/* Auto-play indicator */}
            {isAutoPlaying && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-white/60 mt-4 text-center"
                >
                    
                </motion.p>
            )}
        </motion.div>
    );
}