# Overview

This is a fully functional AI-powered internship recommendation system specifically designed for PM (Product Management) internships. The application helps students and recent graduates find personalized internship opportunities by matching their skills, education level, sector interests, and location preferences with available positions. The system uses a Flask backend with sophisticated recommendation algorithms and a React TypeScript frontend with modern UI components. Both backend and frontend are running successfully with proper integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS v3 for utility-first styling with custom color schemes for branding
- **Component Structure**: Modular component-based architecture with Header, Hero, CandidateForm, RecommendationCards, LoadingSpinner, and ErrorMessage components
- **State Management**: React hooks (useState) for local state management
- **HTTP Client**: Axios for API communication with the backend running on port 8000
- **UI Libraries**: React Select for enhanced multi-select dropdowns, React Icons v4.10.1 for consistent iconography
- **Mobile-First Design**: Responsive design using Tailwind's responsive utilities for optimal mobile experience

## Backend Architecture
- **Framework**: Flask with CORS enabled running on port 8000 for cross-origin requests
- **Data Processing**: pandas and numpy for data manipulation and recommendation calculations
- **Data Storage**: JSON file-based storage for internship data with 8 realistic PM internship opportunities
- **Recommendation Engine**: Sophisticated weighted scoring algorithm (skills 40%, sector 30%, location 20%, education 10%) with detailed match breakdowns
- **API Design**: RESTful `/recommend` endpoint with comprehensive error handling and health checks

## Design Patterns
- **Component Composition**: React components are composed with clear props interfaces
- **Error Handling**: Centralized error handling with user-friendly error messages
- **Loading States**: Visual feedback during API requests with spinner components
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

## Data Flow
- User fills out profile form with skills, education, location, and sector preferences
- Frontend validates and sends profile data to Flask backend via POST request
- Backend processes data against internship database and calculates compatibility scores
- Recommendation algorithm evaluates skill match, location match, and sector alignment
- Results are returned as scored recommendations sorted by relevance
- Frontend displays results in card format with visual match indicators

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Scripts for core functionality
- **TypeScript**: Type safety and enhanced development experience
- **Tailwind CSS**: Utility-first CSS framework with PostCSS and Autoprefixer
- **Axios**: Promise-based HTTP client for API requests
- **React Select**: Enhanced select component for multi-select functionality
- **React Icons**: Comprehensive icon library (Font Awesome icons used)
- **Testing Libraries**: Jest, React Testing Library for component testing

## Backend Dependencies
- **Flask**: Lightweight Python web framework
- **Flask-CORS**: Cross-Origin Resource Sharing support
- **pandas**: Data manipulation and analysis library
- **numpy**: Numerical computing library for recommendation calculations

## Development Tools
- **Create React App**: React application boilerplate and build tooling
- **PostCSS**: CSS processing for Tailwind CSS compilation
- **TypeScript Compiler**: Type checking and compilation
- **Web Vitals**: Performance monitoring for React applications

## API Integration
- **Internal API**: Custom Flask backend at configurable base URL (defaults to localhost:5000)
- **Environment Variables**: Support for REACT_APP_API_URL configuration
- **JSON Data**: File-based internship data storage with structured schemas