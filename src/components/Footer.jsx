import React from 'react';
import { Facebook, Twitter, Instagram, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li><a href="#" className="hover:underline">Help Center</a></li>
                            <li><a href="#" className="hover:underline">AirCover</a></li>
                            <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
                            <li><a href="#" className="hover:underline">Disability support</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Hosting</h4>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li><a href="#" className="hover:underline">Airbnb your home</a></li>
                            <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
                            <li><a href="#" className="hover:underline">Hosting resources</a></li>
                            <li><a href="#" className="hover:underline">Community forum</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Airbnb</h4>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li><a href="#" className="hover:underline">Newsroom</a></li>
                            <li><a href="#" className="hover:underline">New features</a></li>
                            <li><a href="#" className="hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:underline">Investors</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li><a href="#" className="hover:underline">contact@cozystay.com</a></li>
                            <li><a href="#" className="hover:underline">+1 (555) 123-4567</a></li>
                            <li className="flex gap-4 mt-4">
                                <a href="#" className="text-gray-600 hover:text-rose-500 transition"><Facebook size={20} /></a>
                                <a href="#" className="text-gray-600 hover:text-rose-500 transition"><Twitter size={20} /></a>
                                <a href="#" className="text-gray-600 hover:text-rose-500 transition"><Instagram size={20} /></a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2026 CozyStay Room. All rights reserved.</p>
                    <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
                        <a href="#" className="hover:underline">Privacy</a>
                        <a href="#" className="hover:underline">Terms</a>
                        <a href="#" className="hover:underline">Sitemap</a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-900 font-bold">
                        <span>Made with</span>
                        <Heart size={16} className="fill-rose-500 text-rose-500" />
                        <span>by Antigravity</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
