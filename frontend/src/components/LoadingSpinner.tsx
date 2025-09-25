import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <FaSpinner className="animate-spin text-primary-500 text-4xl mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Finding Perfect Matches</h3>
        <p className="text-gray-600">Analyzing your profile and matching with internships...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;