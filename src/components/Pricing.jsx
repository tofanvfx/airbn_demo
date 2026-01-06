import React from 'react';
import { Star } from 'lucide-react';

const Pricing = () => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <span className="text-2xl font-bold text-gray-900">₹1,499</span>
                    <span className="text-gray-500"> / night</span>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold">
                    <Star size={16} className="fill-rose-500 text-rose-500" />
                    <span>4.92</span>
                    <span className="text-gray-400">·</span>
                    <span className="text-gray-500 underline">128 reviews</span>
                </div>
            </div>

            <div className="border border-gray-300 rounded-xl overflow-hidden mb-6">
                <div className="grid grid-cols-2 border-b border-gray-300">
                    <div className="p-3 border-r border-gray-300">
                        <label className="text-xs font-bold text-gray-800 uppercase block">Check-in</label>
                        <div className="text-sm text-gray-600 mt-1">Add date</div>
                    </div>
                    <div className="p-3">
                        <label className="text-xs font-bold text-gray-800 uppercase block">Check-out</label>
                        <div className="text-sm text-gray-600 mt-1">Add date</div>
                    </div>
                </div>
                <div className="p-3">
                    <label className="text-xs font-bold text-gray-800 uppercase block">Guests</label>
                    <div className="text-sm text-gray-600 mt-1">1 guest</div>
                </div>
            </div>

            <button className="w-full bg-gradient-to-r from-rose-500 to-rose-600 text-white font-bold py-3.5 rounded-lg hover:from-rose-600 hover:to-rose-700 transition shadow-lg transform active:scale-95">
                Check Availability
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">You won't be charged yet</p>

            <div className="space-y-3 mt-6 text-gray-600">
                <div className="flex justify-between">
                    <span className="underline">₹1,499 x 5 nights</span>
                    <span>₹7,495</span>
                </div>
                <div className="flex justify-between">
                    <span className="underline">Cleaning fee</span>
                    <span>₹850</span>
                </div>
                <div className="flex justify-between">
                    <span className="underline">Service fee</span>
                    <span>₹1,100</span>
                </div>
            </div>

            <hr className="my-4 border-gray-200" />

            <div className="flex justify-between font-bold text-lg text-gray-900">
                <span>Total before taxes</span>
                <span>₹9,445</span>
            </div>
        </div>
    );
};

export default Pricing;
