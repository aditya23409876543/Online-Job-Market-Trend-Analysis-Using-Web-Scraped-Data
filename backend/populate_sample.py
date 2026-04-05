#!/usr/bin/env python3
"""
Populate database with sample data
"""

from database import save_jobs
from utils import generate_sample_data

def main():
    print("🎯 Populating database with sample data...")

    # Generate sample jobs
    sample_jobs = generate_sample_data(200)
    print(f"📊 Generated {len(sample_jobs)} sample jobs")

    # Save to database
    save_jobs(sample_jobs)
    print("✅ Sample data saved to database")

    # Print some stats
    from database import get_jobs
    jobs = get_jobs(10)
    print(f"📈 Database now contains {len(jobs)} jobs")

if __name__ == "__main__":
    main()