#!/usr/bin/env python3
"""
Job Market Analysis Setup and Run Script
"""

import os
import sys
import subprocess
import json
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    print(f"✅ Python {sys.version.split()[0]} detected")

def install_backend_dependencies():
    """Install backend dependencies"""
    print("📦 Installing backend dependencies...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Backend dependencies installed")
    except subprocess.CalledProcessError:
        print("❌ Failed to install backend dependencies")
        sys.exit(1)

def setup_database():
    """Initialize the database"""
    print("🗄️ Setting up database...")
    try:
        from database import init_db
        from utils import generate_sample_data
        init_db()

        # Add sample data
        sample_jobs = generate_sample_data(100)
        from database import save_jobs
        save_jobs(sample_jobs)
        print("✅ Database initialized with sample data")
    except Exception as e:
        print(f"❌ Database setup failed: {e}")
        sys.exit(1)

def run_backend():
    """Run the FastAPI backend"""
    print("🚀 Starting backend server...")
    try:
        import uvicorn
        print("✅ Backend server starting on http://localhost:8000")
        print("📖 API documentation available at http://localhost:8000/docs")
        uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
    except Exception as e:
        print(f"❌ Failed to start backend: {e}")
        sys.exit(1)

def main():
    """Main setup function"""
    print("🎯 Job Market Trend Analysis Setup")
    print("=" * 40)

    # Check Python version
    check_python_version()

    # Install dependencies
    install_backend_dependencies()

    # Setup database
    setup_database()

    # Run backend
    run_backend()

if __name__ == "__main__":
    main()