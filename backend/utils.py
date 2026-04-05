import re
import pandas as pd
from datetime import datetime, timedelta

def clean_text(text):
    """Clean text data"""
    if not text:
        return ""
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text.strip())
    return text

def extract_salary_range(salary_text):
    """Extract salary range from text"""
    if not salary_text:
        return None, None

    # Find all numbers in the text
    numbers = re.findall(r'\d+(?:,\d+)*', salary_text)

    # Convert to integers
    salaries = []
    for num in numbers:
        salaries.append(int(num.replace(',', '')))

    if len(salaries) >= 2:
        return min(salaries), max(salaries)
    elif len(salaries) == 1:
        return salaries[0], salaries[0]
    else:
        return None, None

def categorize_experience(experience_text):
    """Categorize experience level"""
    if not experience_text:
        return "Unknown"

    text = experience_text.lower()

    if any(word in text for word in ['entry', 'junior', '0-2', '1-2']):
        return "Entry Level"
    elif any(word in text for word in ['mid', '3-5', 'intermediate']):
        return "Mid Level"
    elif any(word in text for word in ['senior', 'lead', '6+', 'experienced']):
        return "Senior Level"
    else:
        return "Unknown"

def preprocess_job_data(df):
    """Preprocess the job DataFrame"""
    # Clean text columns
    text_columns = ['title', 'company', 'location', 'description']
    for col in text_columns:
        if col in df.columns:
            df[col] = df[col].apply(clean_text)

    # Extract salary ranges
    if 'salary' in df.columns:
        df['salary_min'], df['salary_max'] = zip(*df['salary'].apply(extract_salary_range))
        df['salary_avg'] = (df['salary_min'] + df['salary_max']) / 2

    # Categorize experience
    if 'experience' in df.columns:
        df['experience_level'] = df['experience'].apply(categorize_experience)

    # Convert date_posted to datetime
    if 'date_posted' in df.columns:
        df['date_posted'] = pd.to_datetime(df['date_posted'], errors='coerce')

    return df

def generate_sample_data(num_jobs=100):
    """Generate sample job data for testing"""
    import random

    titles = [
        "Data Scientist", "Software Engineer", "Data Analyst", "Machine Learning Engineer",
        "Full Stack Developer", "DevOps Engineer", "Product Manager", "UX Designer"
    ]

    companies = [
        "Tech Corp", "Data Inc", "AI Solutions", "Cloud Systems", "StartupXYZ",
        "Big Tech", "Innovation Labs", "Digital Agency"
    ]

    locations = [
        "New York, NY", "San Francisco, CA", "Austin, TX", "Seattle, WA",
        "Boston, MA", "Chicago, IL", "Los Angeles, CA", "Denver, CO"
    ]

    skills_pool = [
        "Python", "Java", "JavaScript", "SQL", "AWS", "React", "Machine Learning",
        "Data Analysis", "Pandas", "NumPy", "TensorFlow", "Docker", "Kubernetes"
    ]

    experience_levels = ["Entry Level", "Mid Level", "Senior Level"]

    jobs = []
    for i in range(num_jobs):
        num_skills = random.randint(3, 8)
        skills = random.sample(skills_pool, num_skills)

        salary_min = random.randint(60000, 150000)
        salary_max = salary_min + random.randint(10000, 50000)

        job = {
            "title": random.choice(titles),
            "company": random.choice(companies),
            "location": random.choice(locations),
            "salary": f"${salary_min:,} - ${salary_max:,}",
            "skills": skills,
            "experience": random.choice(experience_levels),
            "description": f"We are looking for a {random.choice(titles)} with experience in {', '.join(skills[:3])}.",
            "date_posted": (datetime.now() - timedelta(days=random.randint(0, 30))).strftime("%Y-%m-%d")
        }
        jobs.append(job)

    return jobs