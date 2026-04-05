import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getTrends } from '../services/api';

const JobTrends = () => {
  const [trendsData, setTrendsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const data = await getTrends();
        setTrendsData(data);
      } catch (error) {
        console.error('Error fetching trends:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (trendsData?.error) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">No trends data available</p>
      </div>
    );
  }

  // Prepare data for charts
  const trendsChartData = trendsData?.trends ? trendsData.trends.map(item => ({
    date: new Date(item.date_posted).toLocaleDateString(),
    jobs: item.count,
    growth: item.growth_rate
  })) : [];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Job Market Trends
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track job posting trends and market growth over time
        </p>
      </div>

      {/* Trend Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Jobs</h3>
          <p className="text-3xl font-bold text-blue-600">{trendsData?.total_jobs || 0}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Avg Jobs/Day</h3>
          <p className="text-3xl font-bold text-green-600">{trendsData?.avg_jobs_per_day?.toFixed(1) || 'N/A'}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Growth Trend</h3>
          <p className={`text-3xl font-bold ${trendsData?.growth_trend === 'increasing' ? 'text-green-600' : 'text-red-600'}`}>
            {trendsData?.growth_trend || 'N/A'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Data Points</h3>
          <p className="text-3xl font-bold text-purple-600">{trendsChartData.length}</p>
        </div>
      </div>

      {/* Job Postings Over Time */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Job Postings Over Time</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={trendsChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="jobs" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Growth Rate Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Growth Rate Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendsChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value?.toFixed(2)}%`, 'Growth Rate']} />
            <Line type="monotone" dataKey="growth" stroke="#10B981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trend Analysis */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Trend Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Key Insights</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>• The job market shows {trendsData?.growth_trend || 'mixed'} trends over the analyzed period</li>
              <li>• Average of {trendsData?.avg_jobs_per_day?.toFixed(1) || 'N/A'} job postings per day</li>
              <li>• Total of {trendsData?.total_jobs || 0} jobs analyzed in the dataset</li>
              <li>• Data spans {trendsChartData.length} distinct time periods</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Recommendations</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>• Monitor growth rates for emerging trends</li>
              <li>• Focus on periods with high job posting activity</li>
              <li>• Compare trends across different job categories</li>
              <li>• Use historical data for forecasting</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recent Trends Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recent Daily Trends</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700">
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Job Postings</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Growth Rate</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {trendsChartData.slice(-10).reverse().map((item, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.date}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.jobs}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item.growth ? `${item.growth.toFixed(2)}%` : 'N/A'}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.growth > 0 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      item.growth < 0 ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>
                      {item.growth > 0 ? 'Increasing' : item.growth < 0 ? 'Decreasing' : 'Stable'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default JobTrends;