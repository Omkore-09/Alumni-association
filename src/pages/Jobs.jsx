// pages/Jobs.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import mockApi from '../services/mockApi';

const Jobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    companyName: '',
    location: '',
    jobType: 'FULL_TIME',
    experienceLevel: 'ENTRY',
    description: '',
    requirements: '',
    skills: '',
    salaryMin: '',
    salaryMax: '',
    applyLink: '',
    contactEmail: ''
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const data = await mockApi.getAllJobs();
    setJobs(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await mockApi.createJob({
      ...formData,
      requirements: formData.requirements.split('\n').filter(r => r.trim()),
      skills: formData.skills.split(',').map(s => s.trim()),
      salaryMin: parseFloat(formData.salaryMin),
      salaryMax: parseFloat(formData.salaryMax)
    });
    setShowForm(false);
    loadJobs();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      await mockApi.deleteJob(id);
      loadJobs();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Jobs Portal</h1>
          <div className="flex gap-2">
            {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                {showForm ? 'Cancel' : 'Post New Job'}
              </button>
            )}
            <button
              onClick={() => window.history.back()}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Back
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Post a New Job</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Job Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Company</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Job Type</label>
                  <select
                    value={formData.jobType}
                    onChange={(e) => setFormData({...formData, jobType: e.target.value})}
                    className="w-full border rounded-md p-2"
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="INTERNSHIP">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Experience Level</label>
                  <select
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({...formData, experienceLevel: e.target.value})}
                    className="w-full border rounded-md p-2"
                  >
                    <option value="ENTRY">Entry Level</option>
                    <option value="MID">Mid Level</option>
                    <option value="SENIOR">Senior Level</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Salary Min</label>
                  <input
                    type="number"
                    value={formData.salaryMin}
                    onChange={(e) => setFormData({...formData, salaryMin: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Salary Max</label>
                  <input
                    type="number"
                    value={formData.salaryMax}
                    onChange={(e) => setFormData({...formData, salaryMax: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full border rounded-md p-2"
                  rows="3"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Requirements (one per line)</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                  className="w-full border rounded-md p-2"
                  rows="3"
                  placeholder="React experience&#10;3+ years development&#10;Good communication"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  className="w-full border rounded-md p-2"
                  placeholder="React, Node.js, Python"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Apply Link</label>
                <input
                  type="url"
                  value={formData.applyLink}
                  onChange={(e) => setFormData({...formData, applyLink: e.target.value})}
                  className="w-full border rounded-md p-2"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
              >
                Post Job
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map(job => (
            <div key={job.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold">{job.title}</h3>
                {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
                  <button
                    onClick={() => handleDelete(job.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ✕
                  </button>
                )}
              </div>
              <p className="text-gray-600 font-medium">{job.companyName}</p>
              <p className="text-gray-500 text-sm">{job.location}</p>
              
              <div className="mt-2 flex gap-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                  {job.jobType}
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                  {job.experienceLevel}
                </span>
              </div>
              
              <p className="mt-3 text-gray-600 text-sm line-clamp-2">{job.description}</p>
              
              <div className="mt-3">
                <p className="text-sm font-semibold">Skills:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {job.skills?.slice(0, 3).map((skill, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                  {job.skills?.length > 3 && (
                    <span className="text-xs text-gray-500">+{job.skills.length - 3} more</span>
                  )}
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <span className="text-green-600 font-semibold">
                  ₹{job.salaryMin?.toLocaleString()} - ₹{job.salaryMax?.toLocaleString()}
                </span>
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Apply
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {jobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;