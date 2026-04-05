import time
import random
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options
import requests
from bs4 import BeautifulSoup
import json
import os

def get_sample_data():
    """Return sample job data for testing"""
    return [
        {
            "title": "Data Scientist",
            "company": "Tech Corp",
            "location": "New York, NY",
            "salary": "$120,000 - $150,000",
            "skills": ["Python", "Machine Learning", "SQL", "Pandas"],
            "experience": "3-5 years",
            "description": "We are looking for a skilled Data Scientist...",
            "date_posted": "2024-01-15"
        },
        {
            "title": "Software Engineer",
            "company": "Startup Inc",
            "location": "San Francisco, CA",
            "salary": "$100,000 - $130,000",
            "skills": ["Java", "Spring", "React", "AWS"],
            "experience": "2-4 years",
            "description": "Join our team as a Software Engineer...",
            "date_posted": "2024-01-14"
        },
        # Add more sample data...
    ]

def scrape_indeed(keywords, location, num_pages=5):
    """Scrape jobs from Indeed"""
    jobs = []
    base_url = "https://www.indeed.com/jobs"

    chrome_options = Options()
    chrome_options.add_argument("--headless")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)

    try:
        for page in range(num_pages):
            params = {
                "q": keywords,
                "l": location,
                "start": page * 10
            }
            url = requests.Request('GET', base_url, params=params).prepare().url

            driver.get(url)
            time.sleep(random.uniform(2, 5))  # Random delay

            job_cards = driver.find_elements(By.CLASS_NAME, "job_seen_beacon")

            for card in job_cards:
                try:
                    title = card.find_element(By.CLASS_NAME, "jobTitle").text
                    company = card.find_element(By.CLASS_NAME, "companyName").text
                    location_elem = card.find_element(By.CLASS_NAME, "companyLocation")
                    location_text = location_elem.text if location_elem else ""

                    # Try to get salary
                    salary = ""
                    try:
                        salary_elem = card.find_element(By.CLASS_NAME, "salary-snippet")
                        salary = salary_elem.text
                    except:
                        pass

                    # Get job link for more details
                    link = card.find_element(By.TAG_NAME, "a").get_attribute("href")

                    job = {
                        "title": title,
                        "company": company,
                        "location": location_text,
                        "salary": salary,
                        "skills": [],  # Will extract from description
                        "experience": "",
                        "description": "",
                        "date_posted": ""
                    }

                    # Visit job page for more details
                    driver.execute_script("window.open('');")
                    driver.switch_to.window(driver.window_handles[1])
                    driver.get(link)
                    time.sleep(random.uniform(1, 3))

                    try:
                        desc_elem = driver.find_element(By.ID, "jobDescriptionText")
                        description = desc_elem.text
                        job["description"] = description

                        # Extract skills (simple keyword matching)
                        skills_keywords = ["python", "java", "javascript", "sql", "aws", "react", "machine learning", "data analysis"]
                        skills = [kw for kw in skills_keywords if kw.lower() in description.lower()]
                        job["skills"] = skills

                        # Extract experience level
                        if "senior" in title.lower() or "lead" in title.lower():
                            job["experience"] = "Senior"
                        elif "junior" in title.lower() or "entry" in title.lower():
                            job["experience"] = "Entry"
                        else:
                            job["experience"] = "Mid"

                    except:
                        pass

                    driver.close()
                    driver.switch_to.window(driver.window_handles[0])

                    jobs.append(job)

                except Exception as e:
                    print(f"Error parsing job card: {e}")
                    continue

    finally:
        driver.quit()

    return jobs

def scrape_naukri(keywords, location, num_pages=5):
    """Scrape jobs from Naukri (India-focused)"""
    # Similar implementation for Naukri
    # For now, return sample data
    return get_sample_data()[:10]

def scrape_jobs(platform, keywords, location, num_pages):
    """Main scraping function"""
    if platform.lower() == "indeed":
        return scrape_indeed(keywords, location, num_pages)
    elif platform.lower() == "naukri":
        return scrape_naukri(keywords, location, num_pages)
    else:
        # Default to sample data
        print("Using sample data for demonstration")
        return get_sample_data() * num_pages