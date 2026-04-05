import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getSalaryInsights } from '../services/api';

const SalaryInsights = () => {
  const [salaryData, setSalaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        const data = await getSalaryInsights();
        setSalaryData(data);
      } catch (error) {
        console.error('Error fetching salary data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSalaryData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (salaryData?.error) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">No salary data available</p>
      </div>
    );
  }

  // Prepare data for charts
  const experienceSalaryData = salaryData?.salary_by_experience ? Object.entries(salaryData.salary_by_experience).map(([exp, stats]) => ({
    experience: exp,
    mean: stats.mean,
    median: stats.median,
    count: stats.count
  })) : [];

  const locationSalaryData = salaryData?.salary_by_location ? Object.entries(salaryData.salary_by_location).map(([loc, stats]) => ({
    location: loc.split(',')[0], // Simplify location name
    mean: stats.mean,
    count: stats.count
  })).sort((a, b) => b.mean - a.mean).slice(0, 10) : [];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Salary Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Understand salary distributions and trends across experience levels and locations
        </p>
      </div>

      {/* Salary Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Average Salary</h3>
          <p className="text-3xl font-bold text-green-600">
            ${salaryData?.mean_salary?.toLocaleString() || 'N/A'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Median Salary</h3>
          <p className="text-3xl font-bold text-blue-600">
            ${salaryData?.median_salary?.toLocaleString() || 'N/A'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Min Salary</h3>
          <p className="text-3xl font-bold text-purple-600">
            ${salaryData?.min_salary?.toLocaleString() || 'N/A'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Max Salary</h3>
          <p className="text-3xl font-bold text-red-600">
            ${salaryData?.max_salary?.toLocaleString() || 'N/A'}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Salary by Experience */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Salary by Experience Level</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={experienceSalaryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="experience" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']} />
              <Bar dataKey="mean" fill="#3B82F6" name="Mean Salary" />
              <Bar dataKey="median" fill="#10B981" name="Median Salary" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Salary by Location */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Top Paying Locations</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationSalaryData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="location" type="category" width={80} />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Avg Salary']} />
              <Bar dataKey="mean" fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Experience Level Breakdown */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Experience Level Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experienceSalaryData.map((exp, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{exp.experience}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Mean Salary:</span>
                  <span className="font-medium">${exp.mean.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Median Salary:</span>
                  <span className="font-medium">${exp.median.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Job Postings:</span>
                  <span className="font-medium">{exp.count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Salary Range Insights */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Salary Range Insights</h3>
        <div className="prose dark:prose-invert max-w-none">
          <ul className="space-y-2">
            <li>
              <strong>Entry Level:</strong> Typically ranges from ${salaryData?.min_salary?.toLocaleString() || 'N/A'} to ${(salaryData?.mean_salary * 0.8)?.toLocaleString() || 'N/A'}
            </li>
            <li>
              <strong>Mid Level:</strong> Generally falls between ${(salaryData?.mean_salary * 0.9)?.toLocaleString() || 'N/A'} to ${(salaryData?.mean_salary * 1.2)?.toLocaleString() || 'N/A'}
            </li>
            <li>
              <strong>Senior Level:</strong> Usually starts from ${(salaryData?.mean_salary * 1.1)?.toLocaleString() || 'N/A'} and can go up to ${salaryData?.max_salary?.toLocaleString() || 'N/A'}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SalaryInsights;