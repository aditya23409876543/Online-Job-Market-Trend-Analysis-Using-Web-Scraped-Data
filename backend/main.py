from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from scraper import scrape_jobs
from analyzer import analyze_trends, analyze_skills, analyze_salaries
from database import init_db, save_jobs, get_jobs
import json

app = FastAPI(title="Job Market Trend Analysis API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
init_db()

class ScrapeRequest(BaseModel):
    platform: str = "indeed"
    keywords: str = "data scientist"
    location: str = ""
    num_pages: int = 5

@app.post("/scrape-jobs")
async def scrape_jobs_endpoint(request: ScrapeRequest):
    try:
        jobs = scrape_jobs(request.platform, request.keywords, request.location, request.num_pages)
        save_jobs(jobs)
        return {"message": f"Scraped {len(jobs)} jobs", "jobs": jobs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get-trends")
async def get_trends():
    try:
        trends = analyze_trends()
        return trends
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get-skills")
async def get_skills():
    try:
        skills = analyze_skills()
        return skills
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get-salary-insights")
async def get_salary_insights():
    try:
        insights = analyze_salaries()
        return insights
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get-jobs")
async def get_jobs_endpoint(limit: int = 100):
    try:
        jobs = get_jobs(limit)
        return {"jobs": jobs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)