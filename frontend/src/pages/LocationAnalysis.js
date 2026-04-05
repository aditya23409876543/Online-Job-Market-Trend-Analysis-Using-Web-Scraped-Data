import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getJobs } from '../services/api';

const LocationAnalysis = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getJobs(1000); // Get more jobs for location analysis
        setJobs(data.jobs);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Process location data
  const locationStats = jobs.reduce((acc, job) => {
    const location = job.location || 'Unknown';
    if (!acc[location]) {
      acc[location] = { count: 0, jobs: [] };
    }
    acc[location].count += 1;
    acc[location].jobs.push(job);
    return acc;
  }, {});

  const locationChartData = Object.entries(locationStats)
    .map(([location, data]) => ({
      location: location.split(',')[0], // Simplify location name
      count: data.count,
      fullLocation: location
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  // Top companies by location
  const topLocations = Object.keys(locationStats).slice(0, 5);
  const locationCompanyData = topLocations.map(location => {
    const companies = locationStats[location].jobs.reduce((acc, job) => {
      acc[job.company] = (acc[job.company] || 0) + 1;
      return acc;
    }, {});

    return {
      location: location.split(',')[0],
      companies: Object.entries(companies)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([company, count]) => ({ company, count }))
    };
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Location Analysis
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore job opportunities across different locations and regions
        </p>
      </div>

      {/* Location Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Locations</h3>
          <p className="text-3xl font-bold text-blue-600">{Object.keys(locationStats).length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Top Location</h3>
          <p className="text-3xl font-bold text-green-600">{locationChartData[0]?.location || 'N/A'}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Jobs in Top Location</h3>
          <p className="text-3xl font-bold text-purple-600">{locationChartData[0]?.count || 0}</p>
        </div>
      </div>

      {/* Location Distribution Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Job Distribution by Location</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={locationChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="location" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8B5CF6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Location Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {locationCompanyData.map((locData, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Top Companies in {locData.location}
            </h3>
            <div className="space-y-3">
              {locData.companies.map((company, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-gray-900 dark:text-white">{company.company}</span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-sm font-medium">
                    {company.count} jobs
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Location Insights */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Location Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Top Job Hubs</h4>
            <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {locationChartData.slice(0, 5).map((loc, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium">
                    {index + 1}
                  </span>
                  <span>{loc.location} ({loc.count} jobs)</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Location Trends</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>• Remote work opportunities are increasingly common</li>
              <li>• Tech hubs show highest concentration of job postings</li>
              <li>• Major cities dominate job markets</li>
              <li>• Consider cost of living when evaluating locations</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Location Comparison Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Location Comparison</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700">
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Location</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Job Count</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Percentage</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Top Company</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {locationChartData.slice(0, 10).map((loc, index) => {
                const companies = locationStats[loc.fullLocation].jobs.reduce((acc, job) => {
                  acc[job.company] = (acc[job.company] || 0) + 1;
                  return acc;
                }, {});
                const topCompany = Object.entries(companies).sort(([,a], [,b]) => b - a)[0];

                return (
                  <tr key={index}>
                    <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {loc.location}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {loc.count}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {((loc.count / jobs.length) * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {topCompany ? topCompany[0] : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LocationAnalysis;