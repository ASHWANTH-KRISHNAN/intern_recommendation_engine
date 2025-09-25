import React from 'react';
import { FaBriefcase, FaUserGraduate, FaStar } from 'react-icons/fa';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white shadow-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-4 right-16 animate-pulse">
          <FaStar className="text-yellow-300 text-lg opacity-70" />
        </div>
        <div className="absolute top-8 right-32 animate-pulse delay-100">
          <FaStar className="text-yellow-200 text-sm opacity-50" />
        </div>
        <div className="absolute top-12 right-48 animate-pulse delay-200">
          <FaStar className="text-yellow-400 text-xs opacity-60" />
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-6 max-w-4xl relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <FaBriefcase className="text-2xl text-yellow-300" />
                <FaUserGraduate className="text-xl text-blue-200" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                AI Internship Recommender
              </h1>
              <p className="text-blue-100 text-sm md:text-base font-medium">PM Internship Scheme • Find Your Dream Role</p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <div className="bg-white bg-opacity-15 px-4 py-2 rounded-lg backdrop-blur-sm border border-white border-opacity-20">
              <p className="text-blue-100 text-sm font-medium">Your Career Starts Here</p>
              <p className="text-white font-bold text-lg">Dream • Apply • Succeed</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;