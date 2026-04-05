# Job Market Trend Analysis - Setup Guide

## 🎯 Project Overview

This is a complete end-to-end project for analyzing online job market trends using web scraping, data analysis, and interactive visualization.

## 📁 Project Structure

```
ds_project/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── scraper.py           # Web scraping module
│   ├── analyzer.py          # Data analysis functions
│   ├── database.py          # SQLite database operations
│   ├── utils.py             # Utility functions
│   ├── run.py               # Setup and run script
│   ├── populate_sample.py   # Sample data generator
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── SkillsAnalysis.js
│   │   │   ├── SalaryInsights.js
│   │   │   ├── JobTrends.js
│   │   │   └── LocationAnalysis.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🚀 Quick Setup

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run setup script:**
   ```bash
   python run.py
   ```

   This will:
   - Check Python version
   - Install dependencies
   - Initialize database
   - Populate with sample data
   - Start the FastAPI server

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

## 🌐 Accessing the Application

- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Frontend Dashboard**: http://localhost:3000

## 📊 Features Implemented

### Backend Features
- ✅ FastAPI REST API
- ✅ SQLite database
- ✅ Web scraping (Indeed, Naukri, Sample data)
- ✅ Data cleaning and preprocessing
- ✅ Skills analysis with NLP
- ✅ Salary distribution analysis
- ✅ Trend analysis over time
- ✅ Location-based insights

### Frontend Features
- ✅ React dashboard with routing
- ✅ Tailwind CSS styling
- ✅ Interactive charts (Recharts)
- ✅ Responsive design
- ✅ Multiple analysis pages
- ✅ Real-time data fetching

### Analysis Features
- ✅ Top skills identification
- ✅ Job role distribution
- ✅ Salary insights by experience/location
- ✅ Time-based trend analysis
- ✅ Geographic job distribution
- ✅ Company analysis by location

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/scrape-jobs` | POST | Scrape jobs from platforms |
| `/get-trends` | GET | Get job posting trends |
| `/get-skills` | GET | Get skills analysis |
| `/get-salary-insights` | GET | Get salary insights |
| `/get-jobs` | GET | Get job listings |

## 📈 Data Analysis

### Skills Analysis
- Frequency analysis of required skills
- Skills clustering by job roles
- TF-IDF based keyword extraction

### Salary Analysis
- Distribution analysis across experience levels
- Geographic salary variations
- Experience-salary correlations

### Trend Analysis
- Daily job posting volumes
- Growth rate calculations
- Time-series visualizations

## 🎨 UI/UX Features

- Modern dashboard design
- Interactive data visualizations
- Responsive layout for all devices
- Dark/light mode support (configurable)
- Smooth animations and transitions
- Filter and search capabilities

## 🛠️ Technology Stack

### Backend
- **Python 3.8+**
- **FastAPI** - Web framework
- **SQLite** - Database
- **Pandas/NumPy** - Data processing
- **BeautifulSoup/Selenium** - Web scraping
- **NLTK/scikit-learn** - NLP and ML

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Router** - Navigation

## 🔍 Scraping Capabilities

### Supported Platforms
- **Indeed** - Global job listings
- **Naukri** - India-focused jobs
- **Sample Data** - Fallback dataset

### Anti-Detection Measures
- Randomized request delays
- User-agent rotation
- Headless browser operation
- Rate limiting

## 📊 Sample Data

The system includes 200+ sample job records with:
- Realistic job titles and companies
- Geographic distribution
- Salary ranges
- Skills requirements
- Experience levels
- Posting dates

## 🚀 Running the Project

### Option 1: Automated Setup
```bash
# Backend
cd backend && python run.py

# Frontend (new terminal)
cd frontend && npm start
```

### Option 2: Manual Setup
```bash
# Backend
cd backend
pip install -r requirements.txt
python populate_sample.py
python main.py

# Frontend
cd frontend
npm install
npm start
```

## 🎯 Key Insights from Analysis

Based on the sample data analysis:

1. **Top Skills**: Python, Machine Learning, SQL, AWS, React
2. **Popular Roles**: Data Scientist, Software Engineer, Data Analyst
3. **Salary Range**: $60K - $150K depending on experience
4. **Top Locations**: New York, San Francisco, Austin, Seattle
5. **Growth Trend**: Generally increasing job postings

## 🔧 Customization

### Adding New Scrapers
1. Create new function in `scraper.py`
2. Update `scrape_jobs()` function
3. Add platform-specific selectors

### Adding New Analysis
1. Add functions to `analyzer.py`
2. Create new API endpoints in `main.py`
3. Add frontend components for visualization

### Database Schema
Jobs table includes:
- title, company, location
- salary, skills (JSON), experience
- description, date_posted, scraped_at

## 📝 Next Steps

1. **Deploy Backend**: Use Heroku, Railway, or Vercel
2. **Deploy Frontend**: Use Vercel or Netlify
3. **Add Authentication**: User accounts and saved searches
4. **Real-time Updates**: WebSocket connections
5. **Advanced ML**: Job recommendation system
6. **Export Features**: PDF reports, CSV downloads

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - see README.md for details

---

**🎉 Project Complete!**

You now have a fully functional job market analysis system with web scraping, data analysis, and interactive visualization capabilities.