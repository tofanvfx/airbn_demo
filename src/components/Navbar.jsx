import React from 'react';
import { Menu, X, User, Globe, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center">
                            <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white block" aria-label="Airbnb" role="img" focusable="false"><path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 3.25.722 4.937-.283 2.528-1.579 4.804-3.647 6.366-2.152 1.626-4.832 2.213-7.604 1.554-2.772.66-5.452.072-7.604-1.554-2.068-1.562-3.364-3.838-3.647-6.366-.188-1.687.055-3.346.722-4.937l.145-.353c.986-2.296 5.146-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.273 0-2.29.585-3.09 2.016-3.155 5.629-6.361 11.879-7.252 13.97l-.027.065c-.477 1.139-.65 2.327-.514 3.541.196 1.761 1.11 3.399 2.607 4.53 1.581 1.193 3.655 1.621 5.753 1.083l.254-.075c.983-.314 2.151-.233 3.125.17l.082.037c.365.178.653.435.834.743l.088.163.076.155.05.12c.708 1.942 3.18 3.1 5.342 2.339l.138-.052c1.96-.816 2.885-3.102 2.068-5.062l-.052-.116-.296-.583c-.496-1.012-.663-2.126-.499-3.238l.019-.115c.677-3.793 4.887-12.87 5.09-13.398l.055-.157.03-.102c.045-.181.045-.296.012-.416l-.014-.042-.019-.044-.216-.406C18.29 2.585 17.273 2 16 2zm0 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"></path></svg>
                        </div>
                        <span className="text-rose-500 font-bold text-xl tracking-tight hidden md:block">CozyStay</span>
                    </div>

                    {/* Center Search Bar */}
                    <div className="hidden md:flex items-center bg-white border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer py-2.5 px-4 divide-x divide-gray-200">
                        <div className="px-4 text-sm font-semibold text-gray-800">Anywhere</div>
                        <div className="px-4 text-sm font-semibold text-gray-800">Any week</div>
                        <div className="pl-4 pr-2 flex items-center gap-2">
                            <span className="text-sm text-gray-500">Add guests</span>
                            <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center text-white">
                                <Search size={14} strokeWidth={3} />
                            </div>
                        </div>
                    </div>

                    {/* Right Menu */}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="text-sm font-semibold text-gray-800 hover:bg-gray-100 px-4 py-2 rounded-full cursor-pointer transition">
                            Airbnb your home
                        </div>
                        <div className="hover:bg-gray-100 p-2 rounded-full cursor-pointer transition">
                            <Globe size={18} />
                        </div>
                        <div className="flex items-center gap-2 border border-gray-200 rounded-full p-1 pl-3 hover:shadow-md transition cursor-pointer">
                            <Menu size={18} />
                            <div className="bg-gray-500 rounded-full p-1 text-white">
                                <User size={18} className="fill-current" />
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 p-2">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t"
                    >
                        <div className="px-4 pt-2 pb-4 space-y-1">
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Home</a>
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Rooms</a>
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Experiences</a>
                            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-gray-50">Contact</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
