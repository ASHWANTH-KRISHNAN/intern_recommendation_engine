import React from 'react';
import { FaBriefcase, FaUserGraduate } from 'react-icons/fa';

const Header: React.FC = () => {
  return (
    <header className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <FaBriefcase className="text-2xl" />
              <FaUserGraduate className="text-xl" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold">AI Internship Recommender</h1>
              <p className="text-primary-100 text-sm hidden md:block">PM Internship Scheme</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-primary-100 text-sm">Find Your Perfect</p>
            <p className="text-white font-semibold">PM Internship</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;