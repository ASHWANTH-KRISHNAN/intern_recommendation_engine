import React, { useState } from 'react';
import { FaUser, FaGraduationCap, FaCogs, FaBuilding, FaMapMarkerAlt, FaSearch } from 'react-icons/fa';
import Select from 'react-select';
import { CandidateProfile, SkillOption, SectorOption } from '../types';

interface CandidateFormProps {
  onSubmit: (profile: CandidateProfile) => void;
  loading: boolean;
}

const skillOptions: SkillOption[] = [
  { value: 'Product Strategy', label: 'Product Strategy' },
  { value: 'Market Research', label: 'Market Research' },
  { value: 'Data Analysis', label: 'Data Analysis' },
  { value: 'Communication', label: 'Communication' },
  { value: 'Digital Marketing', label: 'Digital Marketing' },
  { value: 'Analytics', label: 'Analytics' },
  { value: 'Social Media', label: 'Social Media' },
  { value: 'Financial Analysis', label: 'Financial Analysis' },
  { value: 'Product Development', label: 'Product Development' },
  { value: 'Research', label: 'Research' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Healthcare Knowledge', label: 'Healthcare Knowledge' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Customer Research', label: 'Customer Research' },
  { value: 'Education Technology', label: 'Education Technology' },
  { value: 'Product Design', label: 'Product Design' },
  { value: 'User Research', label: 'User Research' },
  { value: 'Automotive Knowledge', label: 'Automotive Knowledge' },
  { value: 'Gaming', label: 'Gaming' },
  { value: 'User Experience', label: 'User Experience' },
  { value: 'Project Management', label: 'Project Management' },
  { value: 'Business Analysis', label: 'Business Analysis' },
];

const sectorOptions: SectorOption[] = [
  { value: 'Technology', label: 'Technology' },
  { value: 'Marketing', label: 'Marketing' },
  { value: 'Finance', label: 'Finance' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Education', label: 'Education' },
  { value: 'Automotive', label: 'Automotive' },
  { value: 'Gaming', label: 'Gaming' },
  { value: 'Retail', label: 'Retail' },
  { value: 'Media & Entertainment', label: 'Media & Entertainment' },
];

const educationOptions = [
  { value: 'Undergraduate', label: 'Undergraduate' },
  { value: 'Graduate', label: 'Graduate' },
  { value: 'Postgraduate', label: 'Postgraduate' },
  { value: 'MBA', label: 'MBA' },
];

const CandidateForm: React.FC<CandidateFormProps> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState<CandidateProfile>({
    name: '',
    education_level: '',
    skills: [],
    sector_interests: [],
    preferred_location: '',
  });

  const [errors, setErrors] = useState<Partial<CandidateProfile>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<CandidateProfile> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.education_level) newErrors.education_level = 'Education level is required';
    if (formData.skills.length === 0) newErrors.skills = ['At least one skill is required'];
    if (formData.sector_interests.length === 0) newErrors.sector_interests = ['At least one sector interest is required'];
    if (!formData.preferred_location.trim()) newErrors.preferred_location = 'Preferred location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleSkillsChange = (selectedOptions: any) => {
    setFormData(prev => ({
      ...prev,
      skills: selectedOptions ? selectedOptions.map((option: SkillOption) => option.value) : []
    }));
  };

  const handleSectorChange = (selectedOptions: any) => {
    setFormData(prev => ({
      ...prev,
      sector_interests: selectedOptions ? selectedOptions.map((option: SectorOption) => option.value) : []
    }));
  };

  const customSelectStyles = {
    control: (provided: any) => ({
      ...provided,
      minHeight: '44px',
      border: '1px solid #d1d5db',
      '&:hover': {
        border: '1px solid #3b82f6',
      },
    }),
    multiValue: (provided: any) => ({
      ...provided,
      backgroundColor: '#eff6ff',
    }),
    multiValueLabel: (provided: any) => ({
      ...provided,
      color: '#1d4ed8',
    }),
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Tell Us About Yourself</h2>
        <p className="text-gray-600">Help us find the perfect PM internship for you</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FaUser className="mr-2 text-primary-500" />
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className={`w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Education Level */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FaGraduationCap className="mr-2 text-primary-500" />
            Education Level
          </label>
          <Select
            options={educationOptions}
            value={educationOptions.find(option => option.value === formData.education_level)}
            onChange={(option) => setFormData(prev => ({ ...prev, education_level: option?.value || '' }))}
            styles={customSelectStyles}
            placeholder="Select your education level"
            className={errors.education_level ? 'border-red-500' : ''}
          />
          {errors.education_level && <p className="text-red-500 text-sm mt-1">{errors.education_level}</p>}
        </div>

        {/* Skills */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FaCogs className="mr-2 text-primary-500" />
            Skills & Competencies
          </label>
          <Select
            isMulti
            options={skillOptions}
            value={skillOptions.filter(option => formData.skills.includes(option.value))}
            onChange={handleSkillsChange}
            styles={customSelectStyles}
            placeholder="Select your skills (choose multiple)"
            className={errors.skills ? 'border-red-500' : ''}
          />
          {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills[0]}</p>}
        </div>

        {/* Sector Interests */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FaBuilding className="mr-2 text-primary-500" />
            Sector Interests
          </label>
          <Select
            isMulti
            options={sectorOptions}
            value={sectorOptions.filter(option => formData.sector_interests.includes(option.value))}
            onChange={handleSectorChange}
            styles={customSelectStyles}
            placeholder="Select sectors you're interested in"
            className={errors.sector_interests ? 'border-red-500' : ''}
          />
          {errors.sector_interests && <p className="text-red-500 text-sm mt-1">{errors.sector_interests[0]}</p>}
        </div>

        {/* Preferred Location */}
        <div>
          <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
            <FaMapMarkerAlt className="mr-2 text-primary-500" />
            Preferred Location
          </label>
          <input
            type="text"
            value={formData.preferred_location}
            onChange={(e) => setFormData(prev => ({ ...prev, preferred_location: e.target.value }))}
            className={`w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.preferred_location ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g., Mumbai, Bangalore, Delhi"
          />
          {errors.preferred_location && <p className="text-red-500 text-sm mt-1">{errors.preferred_location}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <FaSearch className="mr-2" />
          {loading ? 'Finding Recommendations...' : 'Get My Recommendations'}
        </button>
      </form>
    </div>
  );
};

export default CandidateForm;