from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import json
import os

app = Flask(__name__)
CORS(app)

# Load internship data
def load_internships():
    """Load internship data from JSON file"""
    try:
        with open('data/internships.json', 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        # Return sample data if file doesn't exist
        return get_sample_internships()

def get_sample_internships():
    """Sample internship data for PM Internship Scheme"""
    return [
        {
            "id": 1,
            "title": "Product Management Intern",
            "organization": "Tech Innovations Ltd",
            "location": "Mumbai",
            "duration": "3 months",
            "sector": "Technology",
            "skills_required": ["Product Strategy", "Market Research", "Data Analysis", "Communication"],
            "description": "Join our product team to learn product strategy and market analysis.",
            "education_level": ["Graduate", "Postgraduate"]
        },
        {
            "id": 2,
            "title": "Digital Marketing PM Intern",
            "organization": "Digital Solutions Corp",
            "location": "Bangalore",
            "duration": "6 months",
            "sector": "Marketing",
            "skills_required": ["Digital Marketing", "Analytics", "Social Media", "Communication"],
            "description": "Work on digital marketing campaigns and product positioning.",
            "education_level": ["Graduate", "Postgraduate"]
        },
        {
            "id": 3,
            "title": "Fintech Product Intern",
            "organization": "Financial Services Inc",
            "location": "Delhi",
            "duration": "4 months",
            "sector": "Finance",
            "skills_required": ["Financial Analysis", "Product Development", "Research", "Technology"],
            "description": "Develop financial products and analyze market trends.",
            "education_level": ["Graduate", "Postgraduate", "MBA"]
        },
        {
            "id": 4,
            "title": "Healthcare PM Intern",
            "organization": "MedTech Solutions",
            "location": "Hyderabad",
            "duration": "5 months",
            "sector": "Healthcare",
            "skills_required": ["Healthcare Knowledge", "Product Strategy", "Research", "Communication"],
            "description": "Work on healthcare product development and market research.",
            "education_level": ["Graduate", "Postgraduate"]
        },
        {
            "id": 5,
            "title": "E-commerce Product Intern",
            "organization": "Online Retail Giant",
            "location": "Pune",
            "duration": "3 months",
            "sector": "E-commerce",
            "skills_required": ["E-commerce", "Data Analysis", "Customer Research", "Product Strategy"],
            "description": "Analyze customer behavior and improve product features.",
            "education_level": ["Graduate", "Postgraduate"]
        },
        {
            "id": 6,
            "title": "EdTech Product Intern",
            "organization": "Learning Platform Ltd",
            "location": "Chennai",
            "duration": "4 months",
            "sector": "Education",
            "skills_required": ["Education Technology", "Product Design", "User Research", "Analytics"],
            "description": "Design educational products and conduct user research.",
            "education_level": ["Graduate", "Postgraduate"]
        },
        {
            "id": 7,
            "title": "Automotive PM Intern",
            "organization": "Auto Innovations",
            "location": "Mumbai",
            "duration": "6 months",
            "sector": "Automotive",
            "skills_required": ["Automotive Knowledge", "Product Development", "Market Research", "Technology"],
            "description": "Work on automotive product development and innovation.",
            "education_level": ["Graduate", "Postgraduate", "MBA"]
        },
        {
            "id": 8,
            "title": "Gaming Product Intern",
            "organization": "GameDev Studios",
            "location": "Bangalore",
            "duration": "3 months",
            "sector": "Gaming",
            "skills_required": ["Gaming", "Product Strategy", "User Experience", "Analytics"],
            "description": "Develop gaming products and analyze player behavior.",
            "education_level": ["Graduate", "Postgraduate"]
        }
    ]

def calculate_skill_match(user_skills, required_skills):
    """Calculate skill match percentage"""
    if not user_skills or not required_skills:
        return 0
    
    user_skills_lower = [skill.lower().strip() for skill in user_skills]
    required_skills_lower = [skill.lower().strip() for skill in required_skills]
    
    matches = sum(1 for skill in user_skills_lower if skill in required_skills_lower)
    return matches / len(required_skills) * 100

def calculate_location_match(user_location, internship_location):
    """Calculate location match score"""
    if not user_location or not internship_location:
        return 50  # Neutral score
    
    if user_location.lower().strip() == internship_location.lower().strip():
        return 100
    else:
        # Check for partial matches (e.g., state level)
        user_words = user_location.lower().split()
        internship_words = internship_location.lower().split()
        if any(word in internship_words for word in user_words):
            return 70
        return 30

def calculate_sector_match(user_sectors, internship_sector):
    """Calculate sector match score"""
    if not user_sectors or not internship_sector:
        return 50  # Neutral score
    
    user_sectors_lower = [sector.lower().strip() for sector in user_sectors]
    if internship_sector.lower().strip() in user_sectors_lower:
        return 100
    return 20

def calculate_education_match(user_education, required_education):
    """Calculate education level match"""
    if not user_education or not required_education:
        return 50
    
    if user_education in required_education:
        return 100
    return 30

@app.route('/recommend', methods=['POST'])
def recommend_internships():
    try:
        data = request.get_json()
        
        # Extract user profile
        name = data.get('name', '')
        education_level = data.get('education_level', '')
        skills = data.get('skills', [])
        sector_interests = data.get('sector_interests', [])
        preferred_location = data.get('preferred_location', '')
        
        # Load internships
        internships = load_internships()
        
        # Calculate scores for each internship
        scored_internships = []
        for internship in internships:
            skill_score = calculate_skill_match(skills, internship['skills_required'])
            location_score = calculate_location_match(preferred_location, internship['location'])
            sector_score = calculate_sector_match(sector_interests, internship['sector'])
            education_score = calculate_education_match(education_level, internship['education_level'])
            
            # Weighted total score
            total_score = (skill_score * 0.4 + 
                          sector_score * 0.3 + 
                          location_score * 0.2 + 
                          education_score * 0.1)
            
            scored_internships.append({
                **internship,
                'match_score': round(total_score, 2),
                'skill_match': round(skill_score, 2),
                'location_match': round(location_score, 2),
                'sector_match': round(sector_score, 2)
            })
        
        # Sort by score and return top 5
        recommendations = sorted(scored_internships, key=lambda x: x['match_score'], reverse=True)[:5]
        
        return jsonify({
            'success': True,
            'recommendations': recommendations,
            'user_profile': {
                'name': name,
                'education_level': education_level,
                'skills': skills,
                'sector_interests': sector_interests,
                'preferred_location': preferred_location
            }
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'AI Internship Recommender API is running'})

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'AI Internship Recommender API',
        'version': '1.0.0',
        'endpoints': [
            'POST /recommend - Get internship recommendations',
            'GET /health - Health check'
        ]
    })

if __name__ == '__main__':
    # Create data directory if it doesn't exist
    os.makedirs('data', exist_ok=True)
    
    # Save sample data to JSON file
    sample_data = get_sample_internships()
    with open('data/internships.json', 'w') as f:
        json.dump(sample_data, f, indent=2)
    
    app.run(host='0.0.0.0', port=5000, debug=True)