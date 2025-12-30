
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-[#004a99] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Reliable Healthcare Resources <br className="hidden md:block" /> at Your Fingertips
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Find the best hospitals, government schemes, and medical services available across India.
          </p>
          
          <div className="max-w-2xl mx-auto">
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Search for hospitals, doctors, or cities..."
                className="w-full pl-6 pr-16 py-5 rounded-full text-lg md:text-xl border-2 border-transparent focus:border-blue-300 focus:outline-none shadow-2xl transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-[#004a99] text-white px-8 rounded-full font-bold hover:bg-blue-800 transition-colors flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="hidden sm:inline">Search</span>
              </button>
            </form>
            <p className="mt-4 text-sm text-blue-200">
              Try searching: "AIIMS Delhi", "Best Cardiology in Mumbai", "PMJAY Benefits"
            </p>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
        <div className="w-96 h-96 bg-white rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;
