import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Amenities from './components/Amenities';
import Pricing from './components/Pricing';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Host from './components/Host';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />

      <main className="pt-20">
        <Hero />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-16 relative">

            {/* Main Content */}
            <div className="w-full lg:w-2/3 space-y-12">
              <div id="about">
                <About />
              </div>

              <hr className="border-gray-200" />

              <div id="gallery">
                <Gallery />
              </div>

              <hr className="border-gray-200" />

              <div id="amenities">
                <Amenities />
              </div>

              <hr className="border-gray-200" />

              <div id="reviews">
                <Reviews />
              </div>

              <hr className="border-gray-200" />

              <div id="location">
                <Location />
              </div>

              <hr className="border-gray-200" />

              <div id="host">
                <Host />
              </div>
            </div>

            {/* Sidebar Pricing */}
            <div className="hidden lg:block lg:w-1/3 relative">
              <div className="sticky top-28">
                <Pricing />
              </div>
            </div>

          </div>
        </div>

      </main>

      <Footer />

      {/* Mobile Pricing Sticky Bottom (Optional, for real mobile exp) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 flex justify-between items-center shadow-lg">
        <div>
          <span className="text-lg font-bold">₹1,499</span>
          <span className="text-sm text-gray-500"> / night</span>
        </div>
        <button className="bg-rose-600 text-white px-6 py-2 rounded-lg font-bold">
          Check Availability
        </button>
      </div>
    </div>
  );
}

export default App;
