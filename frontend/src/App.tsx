import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CandidateForm from './components/CandidateForm';
import RecommendationCards from './components/RecommendationCards';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { CandidateProfile, InternshipRecommendation, ApiResponse } from './types';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [recommendations, setRecommendations] = useState<InternshipRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleFormSubmit = async (profile: CandidateProfile) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post<ApiResponse>(`${API_BASE_URL}/recommend`, profile);
      
      if (response.data.success) {
        setRecommendations(response.data.recommendations);
        setShowRecommendations(true);
      } else {
        setError('Failed to get recommendations. Please try again.');
      }
    } catch (err) {
      console.error('Error fetching recommendations:', err);
      setError('Unable to connect to the recommendation service. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToForm = () => {
    setShowRecommendations(false);
    setRecommendations([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {!showRecommendations ? (
          <>
            <Hero />
            <CandidateForm onSubmit={handleFormSubmit} loading={loading} />
          </>
        ) : (
          <RecommendationCards 
            recommendations={recommendations}
            onBackToForm={handleBackToForm}
          />
        )}
        
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onDismiss={() => setError(null)} />}
      </main>
    </div>
  );
}

export default App;
