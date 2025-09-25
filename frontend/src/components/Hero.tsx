import React from 'react';
import { FaRocket, FaLightbulb, FaUsers } from 'react-icons/fa';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-8 mb-8">
      <div className="mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Discover Your Dream PM Internship
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Get personalized internship recommendations based on your skills, interests, and location preferences. 
          Start your product management career with the perfect opportunity.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaRocket className="text-primary-500 text-3xl mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">Smart Matching</h3>
          <p className="text-gray-600 text-sm">AI-powered recommendations based on your profile</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaLightbulb className="text-secondary-500 text-3xl mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">Top Companies</h3>
          <p className="text-gray-600 text-sm">Internships from leading organizations across sectors</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaUsers className="text-primary-500 text-3xl mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">Career Growth</h3>
          <p className="text-gray-600 text-sm">Build skills and network for your PM career</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;