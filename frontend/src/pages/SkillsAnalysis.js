import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getSkills } from '../services/api';

const SkillsAnalysis = () => {
  const [skillsData, setSkillsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState('all');

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await getSkills();
        setSkillsData(data);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const topSkillsData = skillsData?.top_skills ? Object.entries(skillsData.top_skills).map(([skill, count]) => ({
    skill,
    count
  })) : [];

  const roles = skillsData?.skills_by_role ? Object.keys(skillsData.skills_by_role) : [];
  const roleSkillsData = selectedRole !== 'all' && skillsData?.skills_by_role[selectedRole]
    ? Object.entries(skillsData.skills_by_role[selectedRole]).map(([skill, count]) => ({
        skill,
        count
      }))
    : topSkillsData;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Skills Analysis
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Discover the most in-demand skills across different job roles
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Filter by Job Role:
          </label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Roles</option>
            {roles.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Skills Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {selectedRole === 'all' ? 'Top In-Demand Skills' : `Skills for ${selectedRole} Roles`}
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={roleSkillsData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="skill" type="category" width={100} />
            <Tooltip />
            <Bar dataKey="count" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Skills List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roleSkillsData.slice(0, 12).map((item, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{item.skill}</h4>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-sm font-medium">
                {item.count}
              </span>
            </div>
            <div className="mt-2">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${(item.count / Math.max(...roleSkillsData.map(d => d.count))) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills Insights */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Skills Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{skillsData?.total_unique_skills || 0}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Unique Skills</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{topSkillsData[0]?.skill || 'N/A'}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Most In-Demand Skill</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{roles.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Job Roles Analyzed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAnalysis;