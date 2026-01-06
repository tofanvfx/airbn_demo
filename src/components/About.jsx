import React from 'react';
import { Bed, Bath, Wifi, Wind, Coffee } from 'lucide-react';

const Feature = ({ icon: Icon, label }) => (
    <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition duration-300">
        <Icon className="w-8 h-8 text-rose-500 mb-2" />
        <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
);

const About = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About the Room</h2>
                        <div className="w-20 h-1 bg-rose-500 rounded-full" />
                        <p className="text-lg text-gray-600 leading-relaxed">
                            This beautifully designed private room offers comfort, privacy, and convenience in the heart of the city.
                            Whether you're traveling solo or as a couple, you'll love the peaceful atmosphere and modern amenities.
                            Step out onto your private balcony for morning coffee or unwind in the spacious queen-sized bed after a long day of exploring.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Ideal for travelers looking for a peaceful stay with all essential amenities including high-speed internet and a dedicated workspace.
                        </p>

                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 pt-6">
                            <Feature icon={Bed} label="Queen Bed" />
                            <Feature icon={Bath} label="Private Bath" />
                            <Feature icon={Wifi} label="Fast Wi-Fi" />
                            <Feature icon={Wind} label="AC" />
                            <Feature icon={Coffee} label="Coffee" />
                        </div>
                    </div>

                    {/* Image/Visual - Optional side image for layout balance */}
                    <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl group">
                        <img
                            src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2070&auto=format&fit=crop"
                            alt="Cozy Corner"
                            className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-6 left-6 text-white">
                            <p className="font-semibold text-lg">Cozy Reading Corner</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
