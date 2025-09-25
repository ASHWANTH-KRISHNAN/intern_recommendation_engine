import React from 'react';
import { FaRocket, FaLightbulb, FaTrophy, FaChartLine } from 'react-icons/fa';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-12 mb-8 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-purple-50 to-white opacity-60 rounded-3xl"></div>
      
      <div className="relative z-10">
        <div className="mb-10">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6">
            <FaTrophy className="text-yellow-500 mr-2" />
            <span className="text-sm font-semibold text-gray-700">India's Premier PM Internship Platform</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-6 leading-tight">
            Discover Your Dream PM Internship
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Get personalized internship recommendations powered by advanced AI matching. 
            <br className="hidden md:block" />
            <span className="text-blue-600 font-semibold">Start your product management career</span> with the perfect opportunity.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <FaRocket className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Smart AI Matching</h3>
            <p className="text-gray-600 leading-relaxed">Advanced algorithms analyze your profile to find the most compatible internship opportunities</p>
          </div>
          
          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <FaLightbulb className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Premium Companies</h3>
            <p className="text-gray-600 leading-relaxed">Access exclusive internships from India's top startups and Fortune 500 companies</p>
          </div>
          
          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <FaChartLine className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Career Acceleration</h3>
            <p className="text-gray-600 leading-relaxed">Fast-track your PM career with mentorship and real-world project experience</p>
          </div>
        </div>

        {/* Statistics bar */}
        <div className="bg-white bg-opacity-80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
              <div className="text-gray-600 text-sm">Internship Opportunities</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-1">95%</div>
              <div className="text-gray-600 text-sm">Matching Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-1">10k+</div>
              <div className="text-gray-600 text-sm">Successful Placements</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;