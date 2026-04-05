import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const scrapeJobs = async (platform, keywords, location, numPages) => {
  const response = await api.post('/scrape-jobs', {
    platform,
    keywords,
    location,
    num_pages: numPages,
  });
  return response.data;
};

export const getTrends = async () => {
  const response = await api.get('/get-trends');
  return response.data;
};

export const getSkills = async () => {
  const response = await api.get('/get-skills');
  return response.data;
};

export const getSalaryInsights = async () => {
  const response = await api.get('/get-salary-insights');
  return response.data;
};

export const getJobs = async (limit = 100) => {
  const response = await api.get(`/get-jobs?limit=${limit}`);
  return response.data;
};

export default api;