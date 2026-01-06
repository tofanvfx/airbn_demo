import React from 'react';
import { Shield, Sparkles } from 'lucide-react';

const Host = () => {
    return (
        <section className="py-20 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-12 items-start">

                    {/* Host Card */}
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 w-full md:w-1/3">
                        <div className="flex flex-col items-center p-8 text-center bg-gray-50">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop"
                                    alt="Host"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md mb-4"
                                />
                                <div className="absolute bottom-4 right-0 bg-rose-500 text-white p-1.5 rounded-full shadow-sm">
                                    <Shield size={16} fill="currentColor" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Hosted by Alex</h3>
                            <p className="text-gray-500">Superhost · 5 years hosting</p>
                        </div>
                        <div className="p-8 space-y-4">
                            <div className="flex items-center gap-3">
                                <Sparkles className="text-yellow-500" />
                                <span className="text-sm">264 Reviews</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Shield className="text-green-500" />
                                <span className="text-sm">Identity Verified</span>
                            </div>
                        </div>
                    </div>

                    {/* Host Bio */}
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900">Meet your Host</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Hi, I’m Alex! I love hosting travelers and ensuring a comfortable and memorable stay.
                            I've been living in this city for 10 years and can recommend the best local spots for food and sightseeing.
                            I'm available 24/7 if you need anything during your stay.
                        </p>

                        <h3 className="font-bold text-gray-900">During your stay</h3>
                        <p className="text-gray-600">
                            I live nearby and am happy to help with any questions or recommendations. You can reach me via the app or phone.
                        </p>

                        <h3 className="font-bold text-gray-900">Alex is a Superhost</h3>
                        <p className="text-gray-600">
                            Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.
                        </p>

                        <button className="mt-4 px-6 py-3 border border-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition">
                            Contact Host
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Host;
