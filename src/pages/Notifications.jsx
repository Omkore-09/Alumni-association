// pages/Notifications.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import mockApi from '../services/mockApi';

const Notifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showSendForm, setShowSendForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await mockApi.getUserNotifications(user.id);
    setNotifications(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const handleSendNotification = async (e) => {
    e.preventDefault();
    await mockApi.sendNotification({
      userId: user.id,
      message,
      type: 'INFO'
    });
    setMessage('');
    setShowSendForm(false);
    loadNotifications();
  };

  const handleMarkAsRead = async (id) => {
    await mockApi.markAsRead(id);
    loadNotifications();
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'JOB_ALERT': return '💼';
      case 'EVENT_UPDATE': return '📅';
      case 'ADMIN_ALERT': return '⚡';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch(type) {
      case 'JOB_ALERT': return 'border-blue-500';
      case 'EVENT_UPDATE': return 'border-green-500';
      case 'ADMIN_ALERT': return 'border-yellow-500';
      default: return 'border-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Notifications</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSendForm(!showSendForm)}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              {showSendForm ? 'Cancel' : 'Send Notification'}
            </button>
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
        {showSendForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Send Notification</h2>
            <form onSubmit={handleSendNotification}>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border rounded-md p-2 mb-4"
                rows="3"
                placeholder="Type your notification message..."
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
              >
                Send
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-4 border-b bg-gray-50">
            <h2 className="font-semibold">All Notifications</h2>
          </div>
          
          <div className="divide-y">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={`p-4 hover:bg-gray-50 transition ${!notification.isRead ? 'bg-blue-50' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <p className={`text-gray-800 ${!notification.isRead ? 'font-semibold' : ''}`}>
                          {notification.message}
                        </p>
                        {!notification.isRead && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded hover:bg-blue-200"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                <span className="text-4xl mb-2 block">📭</span>
                <p>No notifications yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Total</p>
            <p className="text-2xl font-bold">{notifications.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Unread</p>
            <p className="text-2xl font-bold text-blue-600">
              {notifications.filter(n => !n.isRead).length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Read</p>
            <p className="text-2xl font-bold text-green-600">
              {notifications.filter(n => n.isRead).length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;