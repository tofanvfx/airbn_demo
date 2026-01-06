import React from 'react';

const reviews = [
    {
        name: "Sarah Jenkins",
        date: "December 2025",
        text: "Very clean and cozy place. Felt like home. Highly recommended! The host was super responsive and the amenities were exactly as described.",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
    },
    {
        name: "David Chen",
        date: "January 2026",
        text: "Amazing location and beautiful interiors. Had a fantastic stay. The bed was incredibly comfortable.",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
    }
];

const Reviews = () => {
    return (
        <section className="py-20 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-2">
                    <span className="text-rose-500">★</span> 4.92 · 128 Reviews
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reviews.map((review, idx) => (
                        <div key={idx} className="bg-gray-50 p-6 rounded-2xl hover:shadow-md transition">
                            <div className="flex items-center gap-4 mb-4">
                                <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-sm text-gray-500">{review.date}</p>
                                </div>
                            </div>
                            <p className="text-gray-700 leading-relaxed italic">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
