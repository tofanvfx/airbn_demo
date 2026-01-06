import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="relative h-[90vh] w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
                        Your Perfect Stay Starts Here
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto font-light drop-shadow-md">
                        A cozy, comfortable, and affordable stay designed just for you. Escape the ordinary.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg text-lg">
                            Check Availability
                        </button>
                        <button className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-full transition-all transform hover:scale-105 shadow-lg text-lg">
                            View Room
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
