# Online Job Market Trend Analysis

A comprehensive end-to-end project for analyzing online job postings to identify market trends, in-demand skills, salary distributions, and location-based demand patterns.

## 🚀 Features

- **Web Scraping Pipeline**: Automated data collection from job platforms
- **Data Cleaning & Preprocessing**: Robust data processing and validation
- **Exploratory Data Analysis**: Comprehensive statistical analysis
- **Trend Analysis**: Time-based market trend identification
- **Interactive Dashboard**: Modern React-based frontend
- **REST API**: FastAPI backend with multiple endpoints
- **Real-time Updates**: Near real-time data refresh capabilities

## 🏗️ Architecture

### Backend (Python/FastAPI)
- **main.py**: FastAPI application with CORS support
- **scraper.py**: Web scraping module with anti-detection measures
- **analyzer.py**: Data analysis and insights generation
- **database.py**: SQLite database operations
- **utils.py**: Utility functions for data processing

### Frontend (React/Tailwind CSS)
- **Dashboard**: Overview with key metrics and charts
- **Skills Analysis**: In-demand skills visualization
- **Salary Insights**: Salary distribution and trends
- **Job Trends**: Time-series analysis of job postings
- **Location Analysis**: Geographic job market insights

## 📊 Analysis Capabilities

### Skills Analysis
- Top in-demand skills identification
- Skills clustering by job roles
- Keyword extraction from job descriptions
- TF-IDF based skill importance scoring

### Salary Analysis
- Salary distribution across experience levels
- Location-based salary comparisons
- Experience vs salary correlation analysis

### Trend Analysis
- Job posting volume trends over time
- Growth rate calculations
- Seasonal pattern identification

### Location Analysis
- Geographic job distribution
- Top companies by location
- Regional demand patterns

## 🛠️ Technology Stack

### Backend
- **Python 3.8+**
- **FastAPI**: High-performance web framework
- **SQLite**: Lightweight database
- **Pandas & NumPy**: Data manipulation
- **Scikit-learn**: Machine learning utilities
- **BeautifulSoup & Selenium**: Web scraping
- **NLTK**: Natural language processing

### Frontend
- **React 18**: Modern JavaScript library
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Chart library for React
- **Axios**: HTTP client
- **React Router**: Client-side routing

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Chrome browser (for Selenium)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the backend server:**
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The dashboard will be available at `http://localhost:3000`

## 📡 API Endpoints

### Scraping
- `POST /scrape-jobs`: Scrape jobs from specified platform
  ```json
  {
    "platform": "indeed",
    "keywords": "data scientist",
    "location": "New York",
    "num_pages": 5
  }
  ```

### Analytics
- `GET /get-trends`: Get job posting trends
- `GET /get-skills`: Get skills analysis
- `GET /get-salary-insights`: Get salary insights
- `GET /get-jobs`: Get job listings

## 🔍 Data Collection

The scraper supports multiple platforms:
- **Indeed**: Comprehensive job listings
- **Naukri**: India-focused job market
- **Sample Data**: Fallback dataset for testing

### Anti-Detection Measures
- Randomized delays between requests
- User-agent rotation
- Headless browser operation
- Request rate limiting

## 📈 Analysis Methodology

### Skills Extraction
1. Text preprocessing and cleaning
2. TF-IDF vectorization
3. Keyword frequency analysis
4. Skill clustering and categorization

### Salary Analysis
1. Text parsing for salary ranges
2. Statistical distribution analysis
3. Experience level correlation
4. Geographic salary mapping

### Trend Analysis
1. Time-series data aggregation
2. Growth rate calculations
3. Seasonal decomposition
4. Forecasting model preparation

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Theme switching capability
- **Interactive Charts**: Hover effects and tooltips
- **Real-time Updates**: Live data refresh
- **Search & Filters**: Advanced data filtering
- **Export Functionality**: CSV data export

## 🔧 Configuration

### Environment Variables
```bash
# Backend
DATABASE_URL=sqlite:///jobs.db
SCRAPER_DELAY=2-5
MAX_PAGES=10

# Frontend
REACT_APP_API_URL=http://localhost:8000
```

### Scraping Configuration
- Adjustable request delays
- Configurable page limits
- Platform-specific selectors
- Error handling and retries

## 📊 Sample Data

The system includes sample datasets for:
- Job postings with realistic data
- Skills and requirements
- Salary ranges
- Geographic distribution

## 🚀 Deployment

### Backend Deployment
```bash
# Using Uvicorn
uvicorn main:app --host 0.0.0.0 --port 8000

# Using Docker
docker build -t job-analyzer-backend .
docker run -p 8000:8000 job-analyzer-backend
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Serve static files
npm install -g serve
serve -s build -l 3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Job platform APIs and websites for data access
- Open source libraries and frameworks
- Data science and web development communities

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**Note**: This project is for educational and research purposes. Always respect website terms of service and robots.txt when scraping data.