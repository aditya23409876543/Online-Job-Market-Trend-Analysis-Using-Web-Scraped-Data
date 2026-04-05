import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from collections import Counter
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans
import nltk
from nltk.corpus import stopwords
from database import get_jobs_df
from utils import extract_salary_range
import json

# Download NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')
try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

def analyze_trends():
    """Analyze job posting trends over time"""
    df = get_jobs_df()
    if df.empty:
        return {"error": "No data available"}

    # Convert date_posted to datetime
    df['date_posted'] = pd.to_datetime(df['date_posted'], errors='coerce')

    # Group by date and count jobs
    trends = df.groupby(df['date_posted'].dt.date).size().reset_index(name='count')
    trends = trends.sort_values('date_posted')

    # Calculate growth rate
    trends['growth_rate'] = trends['count'].pct_change() * 100

    # Handle NaN values in growth_rate
    trends['growth_rate'] = trends['growth_rate'].fillna(0)

    # Convert date objects to strings for JSON serialization
    trends['date_posted'] = trends['date_posted'].astype(str)

    return {
        "trends": trends.to_dict('records'),
        "total_jobs": len(df),
        "avg_jobs_per_day": trends['count'].mean(),
        "growth_trend": "increasing" if trends['growth_rate'].tail(5).mean() > 0 else "decreasing"
    }

def analyze_skills():
    """Analyze most in-demand skills"""
    df = get_jobs_df()
    if df.empty:
        return {"error": "No data available"}

    # Flatten skills list
    all_skills = []
    for skills in df['skills']:
        if isinstance(skills, list):
            all_skills.extend(skills)

    # Count skill frequencies
    skill_counts = Counter(all_skills)
    top_skills = dict(skill_counts.most_common(20))

    # Skills by job role
    role_skills = {}
    for _, row in df.iterrows():
        role = row['title'].split()[0]  # Simple role extraction
        if role not in role_skills:
            role_skills[role] = []
        if isinstance(row['skills'], list):
            role_skills[role].extend(row['skills'])

    for role in role_skills:
        role_skills[role] = dict(Counter(role_skills[role]).most_common(10))

    return {
        "top_skills": top_skills,
        "skills_by_role": role_skills,
        "total_unique_skills": len(set(all_skills))
    }

def analyze_salaries():
    """Analyze salary distributions"""
    df = get_jobs_df()
    if df.empty:
        return {"error": "No data available"}

    # Extract numeric salary ranges using robust helper
    df['salary_min'], df['salary_max'] = zip(*df['salary'].apply(extract_salary_range))
    df['salary_avg'] = (df['salary_min'] + df['salary_max']) / 2

    # Filter valid salaries
    salary_df = df.dropna(subset=['salary_avg'])

    if salary_df.empty:
        return {"error": "No salary data available"}

    # Salary by experience
    exp_salary = salary_df.groupby('experience')['salary_avg'].agg(['mean', 'median', 'count']).round(2)

    # Salary by location (top locations)
    loc_salary = salary_df.groupby('location')['salary_avg'].agg(['mean', 'count']).round(2)
    loc_salary = loc_salary[loc_salary['count'] > 1].sort_values('mean', ascending=False).head(10)

    # Overall statistics
    stats = {
        "mean_salary": salary_df['salary_avg'].mean(),
        "median_salary": salary_df['salary_avg'].median(),
        "min_salary": salary_df['salary_avg'].min(),
        "max_salary": salary_df['salary_avg'].max(),
        "salary_by_experience": exp_salary.to_dict(),
        "salary_by_location": loc_salary.to_dict()
    }

    return stats

def perform_eda():
    """Perform comprehensive EDA"""
    df = get_jobs_df()
    if df.empty:
        return {"error": "No data available"}

    # Basic statistics
    eda_results = {
        "total_jobs": len(df),
        "unique_companies": df['company'].nunique(),
        "unique_locations": df['location'].nunique(),
        "job_title_distribution": df['title'].value_counts().head(10).to_dict(),
        "company_distribution": df['company'].value_counts().head(10).to_dict(),
        "location_distribution": df['location'].value_counts().head(10).to_dict(),
        "experience_distribution": df['experience'].value_counts().to_dict()
    }

    # Skills analysis
    eda_results.update(analyze_skills())

    # Salary analysis
    eda_results.update(analyze_salaries())

    # Trends
    eda_results.update(analyze_trends())

    return eda_results

def extract_skills_nlp(descriptions):
    """Extract skills using NLP techniques"""
    if not descriptions:
        return []

    # Combine all descriptions
    text = ' '.join(descriptions)

    # Simple TF-IDF for keyword extraction
    vectorizer = TfidfVectorizer(max_features=50, stop_words='english')
    tfidf_matrix = vectorizer.fit_transform([text])
    feature_names = vectorizer.get_feature_names_out()

    # Get top keywords
    scores = tfidf_matrix.toarray()[0]
    top_keywords = [feature_names[i] for i in scores.argsort()[-20:][::-1]]

    return top_keywords