import sqlite3
import pandas as pd
import json
from datetime import datetime

DB_FILE = "jobs.db"

def init_db():
    """Initialize the database"""
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    # Create jobs table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            company TEXT,
            location TEXT,
            salary TEXT,
            skills TEXT,  -- JSON string
            experience TEXT,
            description TEXT,
            date_posted TEXT,
            scraped_at TEXT
        )
    ''')

    conn.commit()
    conn.close()
    seed_sample_data_if_empty()

def count_jobs():
    """Return the number of jobs currently stored"""
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) FROM jobs')
    count = cursor.fetchone()[0]
    conn.close()
    return count

def seed_sample_data_if_empty(num_jobs=100):
    """Seed the database with sample jobs if it is empty"""
    if count_jobs() == 0:
        from utils import generate_sample_data
        sample_jobs = generate_sample_data(num_jobs)
        save_jobs(sample_jobs)


def save_jobs(jobs):
    """Save jobs to database"""
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    for job in jobs:
        cursor.execute('''
            INSERT INTO jobs (title, company, location, salary, skills, experience, description, date_posted, scraped_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            job.get('title', ''),
            job.get('company', ''),
            job.get('location', ''),
            job.get('salary', ''),
            json.dumps(job.get('skills', [])),
            job.get('experience', ''),
            job.get('description', ''),
            job.get('date_posted', ''),
            datetime.now().isoformat()
        ))

    conn.commit()
    conn.close()

def get_jobs(limit=100):
    """Get jobs from database"""
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM jobs ORDER BY scraped_at DESC LIMIT ?', (limit,))
    rows = cursor.fetchall()

    columns = [desc[0] for desc in cursor.description]
    jobs = []
    for row in rows:
        job = dict(zip(columns, row))
        job['skills'] = json.loads(job['skills']) if job['skills'] else []
        jobs.append(job)

    conn.close()
    return jobs

def get_jobs_df():
    """Get jobs as pandas DataFrame"""
    jobs = get_jobs(10000)  # Get all jobs for analysis
    df = pd.DataFrame(jobs)
    return df

def clear_old_data(days=30):
    """Clear data older than specified days"""
    from datetime import timedelta
    cutoff_date = datetime.now() - timedelta(days=days)

    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    cursor.execute('DELETE FROM jobs WHERE scraped_at < ?', (cutoff_date.isoformat(),))
    deleted_count = cursor.rowcount

    conn.commit()
    conn.close()

    return deleted_count