import React from 'react';
import { MapPin } from 'lucide-react';

const Location = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Where you'll be</h2>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                    Located in a peaceful neighborhood with easy access to public transport,
                    restaurants, and local attractions. A 5-minute walk from the city center.
                </p>

                <div className="relative w-full h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
                    {/* Map Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400">
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                            alt="Map Location"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center">
                            <div className="bg-rose-500 p-4 rounded-full shadow-xl animate-bounce">
                                <MapPin className="text-white w-8 h-8" fill="currentColor" />
                            </div>
                            <span className="mt-4 bg-white px-4 py-2 rounded-lg font-semibold shadow-lg text-gray-900">
                                We are here
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;
