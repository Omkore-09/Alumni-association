// pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import mockApi from '../services/mockApi';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    bio: '',
    branch: '',
    batch: '',
    skills: '',
    experience: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await mockApi.getMyProfile();
    setProfile(data);
    setFormData({
      fullName: data.fullName || '',
      bio: data.bio || '',
      branch: data.branch || '',
      batch: data.batch || '',
      skills: data.skills?.join(', ') || '',
      experience: data.experience || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedProfile = await mockApi.updateProfile({
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim())
    });
    setProfile(updatedProfile);
    setIsEditing(false);
  };

  if (!profile) return <div className="p-4">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">My Profile</h1>
          <button
            onClick={() => window.history.back()}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
          {!isEditing ? (
            // View Mode
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{profile.fullName || user?.name}</h2>
                  <p className="text-gray-600">{profile.branch} - Batch {profile.batch}</p>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Edit Profile
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700">Bio</h3>
                  <p className="text-gray-600">{profile.bio || 'No bio added'}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700">Skills</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {profile.skills?.map((skill, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    )) || 'No skills added'}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700">Experience</h3>
                  <p className="text-gray-600">{profile.experience || 'No experience added'}</p>
                </div>
              </div>
            </div>
          ) : (
            // Edit Mode
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
              
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full border rounded-md p-2"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full border rounded-md p-2"
                  rows="3"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Branch</label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}
                  className="w-full border rounded-md p-2"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Batch</label>
                <input
                  type="number"
                  value={formData.batch}
                  onChange={(e) => setFormData({...formData, batch: e.target.value})}
                  className="w-full border rounded-md p-2"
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
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Experience</label>
                <textarea
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  className="w-full border rounded-md p-2"
                  rows="2"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;