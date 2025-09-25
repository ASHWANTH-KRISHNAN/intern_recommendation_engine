export interface CandidateProfile {
  name: string;
  education_level: string;
  skills: string[];
  sector_interests: string[];
  preferred_location: string;
}

export interface InternshipRecommendation {
  id: number;
  title: string;
  organization: string;
  location: string;
  duration: string;
  sector: string;
  skills_required: string[];
  description: string;
  education_level: string[];
  match_score: number;
  skill_match: number;
  location_match: number;
  sector_match: number;
}

export interface ApiResponse {
  success: boolean;
  recommendations: InternshipRecommendation[];
  user_profile: CandidateProfile;
  error?: string;
}

export interface SkillOption {
  value: string;
  label: string;
}

export interface SectorOption {
  value: string;
  label: string;
}