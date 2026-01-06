import React from 'react';
import { Wifi, Tv, Monitor, UserCheck, Zap, Coffee, MapPin, ShieldCheck } from 'lucide-react';

const amenitiesList = [
    { icon: Wifi, label: 'High-speed Wi-Fi', desc: 'Connect seamlessly' },
    { icon: Tv, label: 'Smart TV', desc: 'Netflix & Chill' },
    { icon: UserCheck, label: 'Clean Linens', desc: 'Fresh towels & bedding' },
    //   { icon: Sparkles, label: 'Daily Cleaning', desc: 'Optional service' }, // Sparkles not in lucide-react basic import sometimes, using generic or skipping
    { icon: Zap, label: 'Power Backup', desc: '24/7 Electricity' },
    { icon: Coffee, label: 'Kitchenette', desc: 'Tea & Coffee Maker' },
    { icon: MapPin, label: 'Great Location', desc: 'Near Transport' },
    { icon: ShieldCheck, label: 'Secure', desc: '24/7 Security' },
    { icon: Monitor, label: 'Workspace', desc: 'Desk & Chair' },
];

const Amenities = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">What this place offers</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {amenitiesList.map((item, idx) => (
                        <div key={idx} className="flex items-start p-6 border border-gray-100 rounded-2xl hover:shadow-lg transition duration-300 hover:border-transparent">
                            <item.icon className="w-8 h-8 text-gray-700 mt-1 shrink-0" />
                            <div className="ml-4">
                                <h3 className="font-semibold text-gray-900">{item.label}</h3>
                                <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Amenities;
