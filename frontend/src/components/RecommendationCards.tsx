import React from 'react';
import { FaArrowLeft, FaBuilding, FaMapMarkerAlt, FaClock, FaChartLine, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { InternshipRecommendation } from '../types';

interface RecommendationCardsProps {
  recommendations: InternshipRecommendation[];
  onBackToForm: () => void;
}

const RecommendationCards: React.FC<RecommendationCardsProps> = ({ recommendations, onBackToForm }) => {
  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStarRating = (score: number) => {
    const stars = Math.round(score / 20); // Convert to 1-5 star rating
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={i < stars ? 'text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBackToForm}
          className="flex items-center text-primary-600 hover:text-primary-700 mb-4 transition-colors"
        >
          <FaArrowLeft className="mr-2" />
          Back to Form
        </button>
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Personalized Recommendations</h2>
          <p className="text-gray-600">We found {recommendations.length} internships that match your profile</p>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid gap-6">
        {recommendations.map((internship, index) => (
          <div key={internship.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{internship.title}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getMatchColor(internship.match_score)}`}>
                    {internship.match_score}% Match
                  </div>
                </div>
                
                <div className="flex items-center text-gray-600 mb-2">
                  <FaBuilding className="mr-2 text-sm" />
                  <span className="font-medium">{internship.organization}</span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="mr-1" />
                    {internship.location}
                  </div>
                  <div className="flex items-center">
                    <FaClock className="mr-1" />
                    {internship.duration}
                  </div>
                  <div className="flex items-center">
                    <FaChartLine className="mr-1" />
                    {internship.sector}
                  </div>
                </div>
              </div>
            </div>

            {/* Match Rating */}
            <div className="flex items-center mb-4">
              <span className="text-sm text-gray-600 mr-2">Match Rating:</span>
              <div className="flex items-center space-x-1">
                {getStarRating(internship.match_score)}
              </div>
              <span className="ml-2 text-sm text-gray-500">({internship.match_score}%)</span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-4 leading-relaxed">{internship.description}</p>

            {/* Skills Required */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">Skills Required:</h4>
              <div className="flex flex-wrap gap-2">
                {internship.skills_required.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Match Breakdown */}
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">Match Breakdown:</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                <div className="flex justify-between">
                  <span>Skills:</span>
                  <span className="font-medium">{internship.skill_match}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Sector:</span>
                  <span className="font-medium">{internship.sector_match}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="font-medium">{internship.location_match}%</span>
                </div>
              </div>
            </div>

            {/* Education Level */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-1">Education Requirements:</h4>
              <div className="flex flex-wrap gap-2">
                {internship.education_level.map((level, levelIndex) => (
                  <span
                    key={levelIndex}
                    className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded"
                  >
                    {level}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                Rank #{index + 1} of {recommendations.length}
              </div>
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center text-sm font-medium">
                <FaExternalLinkAlt className="mr-2" />
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="text-center mt-8 p-6 bg-white rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Want to see more opportunities?</h3>
        <p className="text-gray-600 mb-4">Try adjusting your preferences to discover new matches</p>
        <button
          onClick={onBackToForm}
          className="bg-secondary-600 text-white px-6 py-3 rounded-lg hover:bg-secondary-700 transition-colors font-medium"
        >
          Update My Preferences
        </button>
      </div>
    </div>
  );
};

export default RecommendationCards;