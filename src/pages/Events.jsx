// pages/Events.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import mockApi from '../services/mockApi';

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventType: 'OFFLINE',
    venueName: '',
    venueAddress: '',
    meetingLink: '',
    startTime: '',
    endTime: '',
    maxParticipants: '',
    bannerImageUrl: '',
    registrationLink: ''
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await mockApi.getAllEvents();
    setEvents(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await mockApi.createEvent({
      ...formData,
      maxParticipants: parseInt(formData.maxParticipants) || null,
      isActive: true
    });
    setShowForm(false);
    loadEvents();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      await mockApi.deleteEvent(id);
      loadEvents();
    }
  };

  const getEventTypeColor = (type) => {
    switch(type) {
      case 'ONLINE': return 'bg-purple-100 text-purple-800';
      case 'OFFLINE': return 'bg-orange-100 text-orange-800';
      case 'HYBRID': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Events</h1>
          <div className="flex gap-2">
            {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                {showForm ? 'Cancel' : 'Create Event'}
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
            <h2 className="text-2xl font-bold mb-4">Create New Event</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Event Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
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
                  <label className="block text-sm font-medium mb-1">Event Type</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                    className="w-full border rounded-md p-2"
                  >
                    <option value="OFFLINE">Offline</option>
                    <option value="ONLINE">Online</option>
                    <option value="HYBRID">Hybrid</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Max Participants</label>
                  <input
                    type="number"
                    value={formData.maxParticipants}
                    onChange={(e) => setFormData({...formData, maxParticipants: e.target.value})}
                    className="w-full border rounded-md p-2"
                  />
                </div>
                
                {formData.eventType !== 'ONLINE' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1">Venue Name</label>
                      <input
                        type="text"
                        value={formData.venueName}
                        onChange={(e) => setFormData({...formData, venueName: e.target.value})}
                        className="w-full border rounded-md p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Venue Address</label>
                      <input
                        type="text"
                        value={formData.venueAddress}
                        onChange={(e) => setFormData({...formData, venueAddress: e.target.value})}
                        className="w-full border rounded-md p-2"
                      />
                    </div>
                  </>
                )}
                
                {formData.eventType !== 'OFFLINE' && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">Meeting Link</label>
                    <input
                      type="url"
                      value={formData.meetingLink}
                      onChange={(e) => setFormData({...formData, meetingLink: e.target.value})}
                      className="w-full border rounded-md p-2"
                      placeholder="https://zoom.us/j/..."
                    />
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium mb-1">Start Time</label>
                  <input
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">End Time</label>
                  <input
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Banner Image URL</label>
                  <input
                    type="url"
                    value={formData.bannerImageUrl}
                    onChange={(e) => setFormData({...formData, bannerImageUrl: e.target.value})}
                    className="w-full border rounded-md p-2"
                    placeholder="https://example.com/banner.jpg"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Registration Link</label>
                  <input
                    type="url"
                    value={formData.registrationLink}
                    onChange={(e) => setFormData({...formData, registrationLink: e.target.value})}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
              >
                Create Event
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {event.bannerImageUrl && (
                <img 
                  src={event.bannerImageUrl} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-semibold">{event.title}</h3>
                  {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ✕
                    </button>
                  )}
                </div>
                
                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getEventTypeColor(event.eventType)}`}>
                  {event.eventType}
                </span>
                
                <div className="mt-3 space-y-2">
                  <p className="text-gray-600 text-sm">
                    📅 {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString()}
                  </p>
                  
                  {event.eventType !== 'ONLINE' && (
                    <p className="text-gray-600 text-sm">
                      📍 {event.venueName}{event.venueAddress && `, ${event.venueAddress}`}
                    </p>
                  )}
                  
                  {event.eventType !== 'OFFLINE' && event.meetingLink && (
                    <p className="text-gray-600 text-sm">
                      🔗 <a href={event.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        Join Online
                      </a>
                    </p>
                  )}
                </div>
                
                <p className="mt-3 text-gray-600 text-sm line-clamp-2">{event.description}</p>
                
                <div className="mt-4">
                  <a
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  >
                    Register Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {events.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No events scheduled.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;