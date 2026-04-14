// src/pages/Dashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import mockApi from '../services/mockApi';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Briefcase, Calendar,
  Bell, User, Settings, LogOut, TrendingUp,
  Award, BookOpen, MapPin, Clock, ChevronRight,
  Star, Mail, Phone, Github, Linkedin, Twitter,
  GraduationCap, Building2, Zap, Globe, Download,
  Filter, Search, PlusCircle, MessageCircle,
  Activity, BarChart3, PieChart, Target,
  Camera, Menu, X, Edit2, CheckCircle,
  AlertCircle, FileText, Share2, Bookmark,
  ThumbsUp, MessageSquare, Send, Home,
  ChevronLeft, ChevronDown, Upload, Image as ImageIcon,
  ExternalLink, Trash2, MoreVertical, Flag,
  Gift, Coffee, Heart, Shield, Eye,
  Moon, Sun, Globe2, Lock, Unlock,
  RefreshCw, Wifi, WifiOff, Video,
  Mic, MicOff, VideoOff, PhoneCall,
  Paperclip, Smile, SendHorizonal
} from 'lucide-react';

// KIT Logo
const KIT_LOGO = "https://www.kitcoek.in/images/Navbar/LogoVector.png";

// Dummy Images
const ALUMNI_IMAGES = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/75.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg",
  "https://randomuser.me/api/portraits/women/50.jpg",
  "https://randomuser.me/api/portraits/men/22.jpg",
  "https://randomuser.me/api/portraits/women/28.jpg"
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [events, setEvents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [alumniList, setAlumniList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [loading, setLoading] = useState(true);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showSendNotification, setShowSendNotification] = useState(false);
  const [newJobData, setNewJobData] = useState({
    title: '', companyName: '', location: '', jobType: 'FULL_TIME',
    experienceLevel: 'ENTRY', description: '', requirements: '',
    skills: '', salaryMin: '', salaryMax: '', applyLink: '', contactEmail: ''
  });
  const [newEventData, setNewEventData] = useState({
    title: '', description: '', eventType: 'OFFLINE', venueName: '',
    venueAddress: '', meetingLink: '', startTime: '', endTime: '',
    maxParticipants: '', bannerImageUrl: '', registrationLink: ''
  });
  const [notificationMessage, setNotificationMessage] = useState('');
  const messagesEndRef = useRef(null);

  // ============ ROLE BASED PERMISSIONS ============
  const role = user?.role || 'STUDENT';
  const isAdmin = role === 'ADMIN';
  const isTeacher = role === 'TEACHER';
  const isStudent = role === 'STUDENT';
  
  // Permissions
  const canCreateJob = isAdmin || isTeacher;
  const canCreateEvent = isAdmin || isTeacher;
  const canSendNotification = isAdmin || isTeacher;
  const canDeleteJob = isAdmin || isTeacher;
  const canDeleteEvent = isAdmin || isTeacher;
  const canApproveUsers = isAdmin;
  const canViewAnalytics = isAdmin;
  const canEditProfile = true;
  const canApplyJob = isStudent || isTeacher;
  const canRegisterEvent = true;
  const canChat = true;
  const canViewAllProfiles = isAdmin || isTeacher;

  // ============ LOAD ALL DATA ============
  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          loadProfile(),
          loadJobs(),
          loadEvents(),
          loadNotifications(),
          loadAlumniData(),
          loadChats(),
          loadMessages()
        ]);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  // Auto scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ============ API FUNCTIONS ============
  const loadProfile = async () => {
    const userProfile = await mockApi.getMyProfile();
    setProfile(userProfile);
    return userProfile;
  };

  const loadJobs = async () => {
    const jobList = await mockApi.getAllJobs();
    setJobs(jobList);
    return jobList;
  };

  const loadEvents = async () => {
    const eventList = await mockApi.getAllEvents();
    setEvents(eventList);
    return eventList;
  };

  const loadNotifications = async () => {
    if (user?.id) {
      const notifList = await mockApi.getUserNotifications(user.id);
      setNotifications(notifList);
    }
  };

  // ============ FIXED ALUMNI DIRECTORY ============
  const loadAlumniData = () => {
    try {
      // Get profiles from session storage
      const profiles = JSON.parse(sessionStorage.getItem('profiles') || '[]');
      
      // Get users from session storage or create default
      let users = [];
      const storedUsers = sessionStorage.getItem('users');
      
      if (storedUsers) {
        users = JSON.parse(storedUsers);
      } else {
        // Default users
        users = [
          { id: '1', name: 'Rahul Sharma', email: 'rahul@alumni.com', role: 'STUDENT' },
          { id: '2', name: 'Priya Patel', email: 'priya@alumni.com', role: 'TEACHER' },
          { id: '3', name: 'Admin User', email: 'admin@alumni.com', role: 'ADMIN' },
          { id: '4', name: 'Amit Kumar', email: 'amit@alumni.com', role: 'STUDENT' },
          { id: '5', name: 'Sneha Joshi', email: 'sneha@alumni.com', role: 'STUDENT' },
          { id: '6', name: 'Vikram Singh', email: 'vikram@alumni.com', role: 'STUDENT' },
          { id: '7', name: 'Neha Gupta', email: 'neha@alumni.com', role: 'TEACHER' },
          { id: '8', name: 'Rajesh Patil', email: 'rajesh@alumni.com', role: 'STUDENT' }
        ];
        sessionStorage.setItem('users', JSON.stringify(users));
      }

      // Get current user
      const currentUser = JSON.parse(sessionStorage.getItem('user') || '{}');
      
      // Build alumni data with safe defaults
      const alumniData = users.map((u, index) => {
        const p = profiles.find(prof => prof.userId === u.id) || {};
        
        // Don't show current user in directory (optional - remove if you want to see yourself)
        // if (u.id === currentUser.id) return null;
        
        return {
          id: u.id,
          name: u.name || 'Alumni',
          email: u.email || '',
          role: u.role || 'STUDENT',
          profileImage: ALUMNI_IMAGES[index % ALUMNI_IMAGES.length],
          batch: p.batch || [2018, 2019, 2020, 2021, 2022][Math.floor(Math.random() * 5)],
          branch: p.branch || ['Computer Science', 'IT', 'ECE', 'Mechanical', 'Civil'][Math.floor(Math.random() * 5)],
          company: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'BOSCH', 'L&T'][Math.floor(Math.random() * 7)],
          position: ['Software Engineer', 'Data Scientist', 'Product Manager', 'Tech Lead', 'Consultant'][Math.floor(Math.random() * 5)],
          location: ['Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Delhi'][Math.floor(Math.random() * 5)],
          connections: Math.floor(Math.random() * 500) + 100,
          isOnline: Math.random() > 0.5,
          bio: p.bio || 'KITCOEK Alumni',
          skills: p.skills || ['React', 'JavaScript', 'Python']
        };
      }).filter(Boolean); // Remove null entries
      
      setAlumniList(alumniData);
      setOnlineUsers(alumniData.filter(a => a?.isOnline).map(a => a.id));
      
    } catch (error) {
      console.error('Error loading alumni data:', error);
      setAlumniList([]);
    }
  };

  const loadChats = () => {
    if (!alumniList || alumniList.length === 0) return;
    
    const mockChats = alumniList.slice(0, 5).map((alumni, i) => ({
      id: `chat-${i}`,
      userId: alumni.id,
      name: alumni.name,
      image: alumni.profileImage,
      lastMessage: i === 0 ? 'Hey, are you coming to the alumni meet?' : 
                  i === 1 ? 'Thanks for connecting!' : 
                  'Check out this job opportunity',
      timestamp: new Date(Date.now() - i * 3600000).toISOString(),
      unread: i === 0 ? 2 : 0,
      isOnline: alumni.isOnline
    }));
    setChats(mockChats);
  };

  const loadMessages = (chatId = selectedChat) => {
    if (!chatId) return;
    
    const mockMessages = [
      {
        id: 'msg1',
        senderId: '2',
        text: 'Hey! How are you?',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        isRead: true
      },
      {
        id: 'msg2',
        senderId: user.id,
        text: 'I am good! Thanks for asking.',
        timestamp: new Date(Date.now() - 7100000).toISOString(),
        isRead: true
      },
      {
        id: 'msg3',
        senderId: '2',
        text: 'Are you attending the alumni meet this weekend?',
        timestamp: new Date(Date.now() - 7000000).toISOString(),
        isRead: true
      },
      {
        id: 'msg4',
        senderId: user.id,
        text: 'Yes, definitely! Looking forward to it.',
        timestamp: new Date(Date.now() - 6900000).toISOString(),
        isRead: true
      }
    ];
    setMessages(mockMessages);
  };

  // ============ FIXED CRUD OPERATIONS ============
  
  // CREATE Job - WITH AUTO REDIRECT
  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const jobData = {
        ...newJobData,
        requirements: newJobData.requirements.split('\n').filter(r => r.trim()),
        skills: newJobData.skills.split(',').map(s => s.trim()),
        salaryMin: parseFloat(newJobData.salaryMin) || 0,
        salaryMax: parseFloat(newJobData.salaryMax) || 0,
        createdBy: user.id,
        createdAt: new Date().toISOString(),
        isActive: true
      };
      
      const created = await mockApi.createJob(jobData);
      setJobs([created, ...jobs]);
      setShowCreateJob(false);
      
      // ✅ RESET FORM
      setNewJobData({
        title: '', companyName: '', location: '', jobType: 'FULL_TIME',
        experienceLevel: 'ENTRY', description: '', requirements: '',
        skills: '', salaryMin: '', salaryMax: '', applyLink: '', contactEmail: ''
      });
      
      // ✅ REDIRECT TO JOBS PAGE
      setActiveTab('jobs');
      
      // Send notification
      await mockApi.sendNotification({
        userId: 'all',
        message: `New job posted: ${jobData.title} at ${jobData.companyName}`,
        type: 'JOB_ALERT'
      });
    } catch (error) {
      console.error('Error creating job:', error);
    }
  };

  // DELETE Job
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await mockApi.deleteJob(jobId);
      setJobs(jobs.filter(j => j.id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  // CREATE Event - WITH AUTO REDIRECT
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      const eventData = {
        ...newEventData,
        maxParticipants: parseInt(newEventData.maxParticipants) || null,
        createdBy: user.id,
        createdAt: new Date().toISOString(),
        isActive: true
      };
      
      const created = await mockApi.createEvent(eventData);
      setEvents([created, ...events]);
      setShowCreateEvent(false);
      
      // ✅ RESET FORM
      setNewEventData({
        title: '', description: '', eventType: 'OFFLINE', venueName: '',
        venueAddress: '', meetingLink: '', startTime: '', endTime: '',
        maxParticipants: '', bannerImageUrl: '', registrationLink: ''
      });
      
      // ✅ REDIRECT TO EVENTS PAGE
      setActiveTab('events');
      
      // Send notification
      await mockApi.sendNotification({
        userId: 'all',
        message: `New event: ${eventData.title} - Register now!`,
        type: 'EVENT_UPDATE'
      });
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  // DELETE Event
  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await mockApi.deleteEvent(eventId);
      setEvents(events.filter(e => e.id !== eventId));
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  // SEND Notification
  const handleSendNotification = async (e) => {
    e.preventDefault();
    try {
      // Send to all users or specific role
      const targetUsers = isAdmin ? alumniList : [user];
      for (const target of targetUsers) {
        if (target?.id) {
          await mockApi.sendNotification({
            userId: target.id,
            message: notificationMessage,
            type: isAdmin ? 'ADMIN_ALERT' : 'INFO',
            sentBy: user.id
          });
        }
      }
      setNotificationMessage('');
      setShowSendNotification(false);
      alert('Notification sent successfully!');
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  // UPDATE Profile
  const handleUpdateProfile = async (updatedData) => {
    try {
      const updated = await mockApi.updateProfile(updatedData);
      setProfile(updated);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  // SEND Message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;
    
    const message = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      text: newMessage,
      timestamp: new Date().toISOString(),
      isRead: false
    };
    
    setMessages([...messages, message]);
    setNewMessage('');
    
    // Simulate reply after 2 seconds
    setTimeout(() => {
      const reply = {
        id: `msg-${Date.now() + 1}`,
        senderId: selectedChat.userId,
        text: 'Thanks for your message! I\'ll get back to you soon.',
        timestamp: new Date().toISOString(),
        isRead: false
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  // APPLY for Job
  const handleApplyJob = (applyLink) => {
    window.open(applyLink, '_blank', 'noopener,noreferrer');
  };

  // REGISTER for Event
  const handleRegisterEvent = (registrationLink) => {
    window.open(registrationLink, '_blank', 'noopener,noreferrer');
  };

  // CONNECT with Alumni
  const handleConnect = async (alumniId) => {
    await mockApi.sendNotification({
      userId: alumniId,
      message: `${user.name} wants to connect with you`,
      type: 'INFO'
    });
    alert('Connection request sent!');
  };

  // Filter alumni based on search and filters
  const filteredAlumni = alumniList.filter(alumni => {
    if (!alumni) return false;
    const matchesSearch = searchTerm === '' || 
      (alumni.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (alumni.branch?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (alumni.company?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    const matchesBatch = selectedBatch === 'all' || alumni.batch?.toString() === selectedBatch;
    const matchesBranch = selectedBranch === 'all' || alumni.branch === selectedBranch;
    return matchesSearch && matchesBatch && matchesBranch;
  });

  // ============ ROLE BASED STATS ============
  const getStats = () => {
    switch(role) {
      case 'ADMIN':
        return [
          { label: 'Total Alumni', value: '12,847', icon: Users, change: '+247', color: 'purple' },
          { label: 'Active Jobs', value: jobs.length, icon: Briefcase, change: '+12', color: 'blue' },
          { label: 'Events', value: events.length, icon: Calendar, change: '+5', color: 'green' },
          { label: 'Pending', value: '8', icon: CheckCircle, change: '+3', color: 'yellow' }
        ];
      case 'TEACHER':
        return [
          { label: 'My Jobs', value: jobs.filter(j => j.createdBy === user.id).length, icon: Briefcase, change: '+2', color: 'blue' },
          { label: 'My Events', value: events.filter(e => e.createdBy === user.id).length, icon: Calendar, change: '+1', color: 'green' },
          { label: 'Mentees', value: '45', icon: Users, change: '+8', color: 'purple' },
          { label: 'Endorsements', value: '89', icon: Award, change: '+12', color: 'yellow' }
        ];
      default: // STUDENT
        return [
          { label: 'Applications', value: '5', icon: Briefcase, change: '+2', color: 'blue' },
          { label: 'Saved Jobs', value: '12', icon: Bookmark, change: '+3', color: 'green' },
          { label: 'Events', value: events.length, icon: Calendar, change: '+1', color: 'purple' },
          { label: 'Connections', value: '28', icon: Users, change: '+5', color: 'yellow' }
        ];
    }
  };

  // ============ ROLE BASED MENU ============
  const getMenuItems = () => {
    const items = [
      { icon: LayoutDashboard, label: 'Overview', tab: 'overview', show: true },
      { icon: User, label: 'My Profile', tab: 'profile', show: true },
      { icon: Briefcase, label: 'Jobs', tab: 'jobs', show: true },
      { icon: Calendar, label: 'Events', tab: 'events', show: true },
      { icon: Bell, label: 'Notifications', tab: 'notifications', show: true },
      { icon: MessageCircle, label: 'Messages', tab: 'chat', show: true, badge: chats.filter(c => c.unread > 0).length },
      { icon: Users, label: 'Alumni Directory', tab: 'directory', show: true },
    ];
    
    if (isAdmin) {
      items.push(
        { icon: BarChart3, label: 'Analytics', tab: 'analytics', show: true },
        { icon: CheckCircle, label: 'Approvals', tab: 'approvals', show: true, badge: 8 }
      );
    }
    
    if (isTeacher || isAdmin) {
      items.push(
        { icon: PlusCircle, label: 'Create Job', tab: 'create-job', show: true },
        { icon: Calendar, label: 'Create Event', tab: 'create-event', show: true }
      );
    }
    
    items.push({ icon: Settings, label: 'Settings', tab: 'settings', show: true });
    
    return items;
  };

  const getRoleColor = () => {
    switch(role) {
      case 'ADMIN': return 'purple';
      case 'TEACHER': return 'blue';
      default: return 'green';
    }
  };

  const roleColor = getRoleColor();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* ============ SIDEBAR ============ */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white shadow-xl transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          
          {/* Logo */}
          <div className="p-5 border-b">
            <div className="flex items-center gap-3">
              <img src={KIT_LOGO} alt="KITCOEK" className="h-10 w-auto" />
              <div>
                <h1 className="text-lg font-bold text-gray-900">AlumniConnect</h1>
                <p className="text-xs text-gray-500">KITCOEK • {role}</p>
              </div>
            </div>
          </div>

          {/* User Card */}
          <div className="p-4 mx-3 mt-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{user?.name || 'User'}</h3>
                <div className="flex items-center gap-1 mt-0.5">
                  <Shield className={`w-3 h-3 ${
                    role === 'ADMIN' ? 'text-purple-600' : 
                    role === 'TEACHER' ? 'text-blue-600' : 'text-green-600'
                  }`} />
                  <span className={`text-xs font-medium ${
                    role === 'ADMIN' ? 'text-purple-600' : 
                    role === 'TEACHER' ? 'text-blue-600' : 'text-green-600'
                  }`}>
                    {role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation - Role Based */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {getMenuItems().map((item) => item.show && (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  activeTab === item.tab
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${
                  activeTab === item.tab ? 'text-white' : 'text-gray-500'
                }`} />
                <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    activeTab === item.tab
                      ? 'bg-white text-blue-600'
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Toggle */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white"
      >
        {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* ============ MAIN CONTENT ============ */}
      <main className="flex-1 min-w-0">
        
        {/* Top Bar */}
        <header className="bg-white border-b sticky top-0 z-40">
          <div className="px-5 py-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Menu className="w-5 h-5 text-gray-600" />
                </button>
                <h2 className="text-xl font-bold text-gray-900">
                  {activeTab === 'overview' && 'Dashboard'}
                  {activeTab === 'profile' && 'My Profile'}
                  {activeTab === 'jobs' && 'Job Portal'}
                  {activeTab === 'events' && 'Events'}
                  {activeTab === 'notifications' && 'Notifications'}
                  {activeTab === 'chat' && 'Messages'}
                  {activeTab === 'directory' && 'Alumni Directory'}
                  {activeTab === 'analytics' && 'Analytics'}
                  {activeTab === 'approvals' && 'Approvals'}
                  {activeTab === 'create-job' && 'Post New Job'}
                  {activeTab === 'create-event' && 'Create Event'}
                  {activeTab === 'settings' && 'Settings'}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <img src={KIT_LOGO} alt="KIT" className="h-8 w-auto hidden md:block" />
                
                {/* Quick Actions */}
                {canCreateJob && (
                  <button
                    onClick={() => setActiveTab('create-job')}
                    className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Post Job
                  </button>
                )}
                
                {canCreateEvent && (
                  <button
                    onClick={() => setActiveTab('create-event')}
                    className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Create Event
                  </button>
                )}

                {/* Notifications Bell */}
                <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                  <Bell className="w-5 h-5 text-gray-600" />
                  {notifications.filter(n => !n.isRead).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>

                {/* User Menu */}
                <div className="flex items-center gap-2 pl-2 border-l">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                    <p className={`text-xs ${
                      role === 'ADMIN' ? 'text-purple-600' :
                      role === 'TEACHER' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {role}
                    </p>
                  </div>
                  <div className={`w-8 h-8 bg-gradient-to-br ${
                    role === 'ADMIN' ? 'from-purple-500 to-purple-600' :
                    role === 'TEACHER' ? 'from-blue-500 to-blue-600' : 'from-green-500 to-green-600'
                  } rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ============ CONTENT AREA ============ */}
        <div className="p-5">
          <AnimatePresence mode="wait">
            
            {/* ======== OVERVIEW ======== */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-5"
              >
                {/* Welcome Banner - Role Based */}
                <div className={`bg-gradient-to-r ${
                  role === 'ADMIN' ? 'from-purple-600 to-purple-700' :
                  role === 'TEACHER' ? 'from-blue-600 to-blue-700' : 'from-green-600 to-green-700'
                } rounded-xl p-5 text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">
                        {role === 'ADMIN' && 'Welcome, Administrator!'}
                        {role === 'TEACHER' && 'Welcome, Professor!'}
                        {role === 'STUDENT' && 'Welcome back, Alumni!'}
                      </h3>
                      <p className="text-sm text-white/90">
                        {role === 'ADMIN' && 'You have 8 pending approvals and 156 active jobs'}
                        {role === 'TEACHER' && `${jobs.filter(j => j.createdBy === user.id).length} jobs posted • ${events.filter(e => e.createdBy === user.id).length} events hosted`}
                        {role === 'STUDENT' && `${jobs.length} new jobs • ${events.length} upcoming events`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {getStats().map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-xs text-green-600 mt-1">{stat.change} this week</p>
                        </div>
                        <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                          <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-3 gap-5">
                  {/* Left - 2 cols */}
                  <div className="lg:col-span-2 space-y-5">
                    
                    {/* Recent Jobs */}
                    <div className="bg-white rounded-xl shadow-sm border p-5">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-900">Recent Jobs</h3>
                        <button onClick={() => setActiveTab('jobs')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          View All <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="space-y-3">
                        {jobs.slice(0, 3).map((job) => (
                          <div key={job.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-gray-600" />
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900 text-sm">{job.title}</h4>
                                <p className="text-xs text-gray-600">{job.companyName}</p>
                              </div>
                            </div>
                            {canApplyJob ? (
                              <button
                                onClick={() => handleApplyJob(job.applyLink)}
                                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 flex items-center gap-1"
                              >
                                Apply <ExternalLink className="w-3 h-3" />
                              </button>
                            ) : (
                              <span className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs">
                                {job.applicants || 0} applicants
                              </span>
                            )}
                            {canDeleteJob && job.createdBy === user.id && (
                              <button
                                onClick={() => handleDeleteJob(job.id)}
                                className="p-1.5 text-gray-400 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Events */}
                    <div className="bg-white rounded-xl shadow-sm border p-5">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-900">Upcoming Events</h3>
                        <button onClick={() => setActiveTab('events')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          View All <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="space-y-3">
                        {events.slice(0, 3).map((event) => (
                          <div key={event.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-gray-600" />
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900 text-sm">{event.title}</h4>
                                <p className="text-xs text-gray-600">
                                  {new Date(event.startTime).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRegisterEvent(event.registrationLink)}
                              className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 flex items-center gap-1"
                            >
                              Register <ExternalLink className="w-3 h-3" />
                            </button>
                            {canDeleteEvent && event.createdBy === user.id && (
                              <button
                                onClick={() => handleDeleteEvent(event.id)}
                                className="p-1.5 text-gray-400 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right - 1 col */}
                  <div className="space-y-5">
                    
                    {/* Quick Actions - Role Based */}
                    <div className={`bg-gradient-to-br ${
                      role === 'ADMIN' ? 'from-purple-600 to-purple-700' :
                      role === 'TEACHER' ? 'from-blue-600 to-blue-700' : 'from-green-600 to-green-700'
                    } rounded-xl p-5 text-white`}>
                      <h3 className="font-semibold mb-3">Quick Actions</h3>
                      <div className="space-y-2">
                        {canCreateJob && (
                          <button
                            onClick={() => setActiveTab('create-job')}
                            className="w-full px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm flex items-center gap-2 transition"
                          >
                            <PlusCircle className="w-4 h-4" />
                            Post a New Job
                          </button>
                        )}
                        {canCreateEvent && (
                          <button
                            onClick={() => setActiveTab('create-event')}
                            className="w-full px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm flex items-center gap-2 transition"
                          >
                            <Calendar className="w-4 h-4" />
                            Create an Event
                          </button>
                        )}
                        {canSendNotification && (
                          <button
                            onClick={() => setShowSendNotification(true)}
                            className="w-full px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm flex items-center gap-2 transition"
                          >
                            <Bell className="w-4 h-4" />
                            Send Announcement
                          </button>
                        )}
                        <button className="w-full px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm flex items-center gap-2 transition">
                          <MessageCircle className="w-4 h-4" />
                          Start a Chat
                        </button>
                      </div>
                    </div>

                    {/* Online Alumni */}
                    <div className="bg-white rounded-xl shadow-sm border p-5">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-gray-900">Online Now</h3>
                        <span className="text-xs text-green-600 font-medium">
                          {onlineUsers.length} online
                        </span>
                      </div>
                      <div className="space-y-3">
                        {alumniList.filter(a => a?.isOnline).slice(0, 5).map((alumni) => (
                          <div key={alumni.id} className="flex items-center gap-3">
                            <div className="relative">
                              <img 
                                src={alumni.profileImage} 
                                alt={alumni.name} 
                                className="w-8 h-8 rounded-full"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = `https://ui-avatars.com/api/?name=${alumni.name}&background=random`;
                                }}
                              />
                              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{alumni.name}</p>
                              <p className="text-xs text-gray-500">{alumni.branch}</p>
                            </div>
                            <button 
                              onClick={() => {
                                setSelectedChat({
                                  id: `chat-${alumni.id}`,
                                  userId: alumni.id,
                                  name: alumni.name,
                                  image: alumni.profileImage,
                                  isOnline: alumni.isOnline
                                });
                                setActiveTab('chat');
                              }}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                            >
                              <MessageSquare className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======== JOBS ======== */}
            {activeTab === 'jobs' && (
              <motion.div
                key="jobs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Header with Create Button */}
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">All Job Opportunities</h2>
                  {canCreateJob && (
                    <button
                      onClick={() => setActiveTab('create-job')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Post New Job
                    </button>
                  )}
                </div>

                {/* Jobs List */}
                <div className="space-y-4">
                  {jobs.map((job) => (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm border p-5">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Building2 className="w-6 h-6 text-gray-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                                {job.createdBy === user.id && (
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">
                                    Your Post
                                  </span>
                                )}
                              </div>
                              <p className="text-gray-600">{job.companyName} • {job.location}</p>
                              
                              <div className="flex flex-wrap gap-2 mt-3">
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                  {job.jobType}
                                </span>
                                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                                  {job.experienceLevel}
                                </span>
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                  ₹{job.salaryMin?.toLocaleString()} - ₹{job.salaryMax?.toLocaleString()}
                                </span>
                              </div>

                              <p className="text-sm text-gray-600 mt-3">{job.description}</p>
                              
                              <div className="mt-3">
                                <p className="text-xs font-semibold text-gray-700 mb-1">Skills Required:</p>
                                <div className="flex flex-wrap gap-2">
                                  {job.skills?.map((skill, i) => (
                                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-2">
                          {canApplyJob && (
                            <button
                              onClick={() => handleApplyJob(job.applyLink)}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                            >
                              Apply Now
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          )}
                          {canDeleteJob && job.createdBy === user.id && (
                            <button
                              onClick={() => handleDeleteJob(job.id)}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
                        <span>Posted: {new Date(job.createdAt).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {job.contactEmail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ======== CREATE JOB ======== */}
            {activeTab === 'create-job' && canCreateJob && (
              <motion.div
                key="create-job"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Post a New Job</h2>
                      <p className="text-sm text-gray-500">Help alumni find opportunities</p>
                    </div>
                  </div>

                  <form onSubmit={handleCreateJob} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                        <input
                          type="text"
                          value={newJobData.title}
                          onChange={(e) => setNewJobData({...newJobData, title: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                        <input
                          type="text"
                          value={newJobData.companyName}
                          onChange={(e) => setNewJobData({...newJobData, companyName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                          type="text"
                          value={newJobData.location}
                          onChange={(e) => setNewJobData({...newJobData, location: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                        <select
                          value={newJobData.jobType}
                          onChange={(e) => setNewJobData({...newJobData, jobType: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="FULL_TIME">Full Time</option>
                          <option value="PART_TIME">Part Time</option>
                          <option value="INTERNSHIP">Internship</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
                        <select
                          value={newJobData.experienceLevel}
                          onChange={(e) => setNewJobData({...newJobData, experienceLevel: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="ENTRY">Entry Level</option>
                          <option value="MID">Mid Level</option>
                          <option value="SENIOR">Senior Level</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Salary Min</label>
                        <input
                          type="number"
                          value={newJobData.salaryMin}
                          onChange={(e) => setNewJobData({...newJobData, salaryMin: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Salary Max</label>
                        <input
                          type="number"
                          value={newJobData.salaryMax}
                          onChange={(e) => setNewJobData({...newJobData, salaryMax: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Apply Link</label>
                        <input
                          type="url"
                          value={newJobData.applyLink}
                          onChange={(e) => setNewJobData({...newJobData, applyLink: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                        <input
                          type="email"
                          value={newJobData.contactEmail}
                          onChange={(e) => setNewJobData({...newJobData, contactEmail: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={newJobData.description}
                        onChange={(e) => setNewJobData({...newJobData, description: e.target.value})}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Requirements (one per line)</label>
                      <textarea
                        value={newJobData.requirements}
                        onChange={(e) => setNewJobData({...newJobData, requirements: e.target.value})}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="React experience&#10;3+ years&#10;Team player"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                      <input
                        type="text"
                        value={newJobData.skills}
                        onChange={(e) => setNewJobData({...newJobData, skills: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="React, Node.js, Python"
                        required
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                      >
                        Post Job
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('jobs')}
                        className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ======== EVENTS ======== */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">All Events</h2>
                  {canCreateEvent && (
                    <button
                      onClick={() => setActiveTab('create-event')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-2"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Create Event
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {events.map((event) => (
                    <div key={event.id} className="bg-white rounded-xl shadow-sm border p-5">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Calendar className="w-6 h-6 text-gray-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-gray-900">{event.title}</h3>
                                {event.createdBy === user.id && (
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">
                                    Your Event
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                              
                              <div className="mt-2 space-y-1">
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString()}
                                </p>
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {event.eventType === 'ONLINE' ? 'Virtual Event' : event.venueName}
                                </p>
                              </div>

                              <div className="mt-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  event.eventType === 'ONLINE' ? 'bg-purple-100 text-purple-700' :
                                  event.eventType === 'OFFLINE' ? 'bg-orange-100 text-orange-700' :
                                  'bg-blue-100 text-blue-700'
                                }`}>
                                  {event.eventType}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-2">
                          <button
                            onClick={() => handleRegisterEvent(event.registrationLink)}
                            className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 flex items-center gap-1"
                          >
                            Register <ExternalLink className="w-3 h-3" />
                          </button>
                          {canDeleteEvent && event.createdBy === user.id && (
                            <button
                              onClick={() => handleDeleteEvent(event.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ======== CREATE EVENT ======== */}
            {activeTab === 'create-event' && canCreateEvent && (
              <motion.div
                key="create-event"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white rounded-xl shadow-sm border p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Create New Event</h2>
                      <p className="text-sm text-gray-500">Host an event for alumni</p>
                    </div>
                  </div>

                  <form onSubmit={handleCreateEvent} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                      <input
                        type="text"
                        value={newEventData.title}
                        onChange={(e) => setNewEventData({...newEventData, title: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={newEventData.description}
                        onChange={(e) => setNewEventData({...newEventData, description: e.target.value})}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                        <select
                          value={newEventData.eventType}
                          onChange={(e) => setNewEventData({...newEventData, eventType: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="OFFLINE">Offline</option>
                          <option value="ONLINE">Online</option>
                          <option value="HYBRID">Hybrid</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Participants</label>
                        <input
                          type="number"
                          value={newEventData.maxParticipants}
                          onChange={(e) => setNewEventData({...newEventData, maxParticipants: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>

                    {newEventData.eventType !== 'ONLINE' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Venue Name</label>
                          <input
                            type="text"
                            value={newEventData.venueName}
                            onChange={(e) => setNewEventData({...newEventData, venueName: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Venue Address</label>
                          <input
                            type="text"
                            value={newEventData.venueAddress}
                            onChange={(e) => setNewEventData({...newEventData, venueAddress: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </>
                    )}

                    {newEventData.eventType !== 'OFFLINE' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Link</label>
                        <input
                          type="url"
                          value={newEventData.meetingLink}
                          onChange={(e) => setNewEventData({...newEventData, meetingLink: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                        <input
                          type="datetime-local"
                          value={newEventData.startTime}
                          onChange={(e) => setNewEventData({...newEventData, startTime: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                        <input
                          type="datetime-local"
                          value={newEventData.endTime}
                          onChange={(e) => setNewEventData({...newEventData, endTime: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Registration Link</label>
                      <input
                        type="url"
                        value={newEventData.registrationLink}
                        onChange={(e) => setNewEventData({...newEventData, registrationLink: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image URL</label>
                      <input
                        type="url"
                        value={newEventData.bannerImageUrl}
                        onChange={(e) => setNewEventData({...newEventData, bannerImageUrl: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="https://example.com/banner.jpg"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                      >
                        Create Event
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('events')}
                        className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ======== CHAT / MESSAGES ======== */}
            {activeTab === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[calc(100vh-120px)]"
              >
                <div className="bg-white rounded-xl shadow-sm border h-full flex">
                  
                  {/* Chat List */}
                  <div className="w-80 border-r">
                    <div className="p-4 border-b">
                      <h3 className="font-semibold text-gray-900">Messages</h3>
                      <p className="text-xs text-gray-500 mt-1">{onlineUsers.length} alumni online</p>
                    </div>
                    <div className="overflow-y-auto h-[calc(100%-70px)]">
                      {chats.map((chat) => (
                        <button
                          key={chat.id}
                          onClick={() => {
                            setSelectedChat(chat);
                            loadMessages(chat.id);
                          }}
                          className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition ${
                            selectedChat?.id === chat.id ? 'bg-blue-50' : ''
                          }`}
                        >
                          <div className="relative">
                            <img 
                              src={chat.image} 
                              alt={chat.name} 
                              className="w-10 h-10 rounded-full"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://ui-avatars.com/api/?name=${chat.name}&background=random`;
                              }}
                            />
                            {chat.isOnline && (
                              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center">
                              <h4 className="text-sm font-semibold text-gray-900 truncate">{chat.name}</h4>
                              <span className="text-xs text-gray-500">
                                {new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 truncate mt-0.5">{chat.lastMessage}</p>
                            {chat.unread > 0 && (
                              <span className="mt-1 px-1.5 py-0.5 bg-blue-600 text-white text-xs rounded-full">
                                {chat.unread}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chat Area */}
                  {selectedChat ? (
                    <div className="flex-1 flex flex-col">
                      {/* Chat Header */}
                      <div className="p-4 border-b flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img 
                              src={selectedChat.image} 
                              alt={selectedChat.name} 
                              className="w-10 h-10 rounded-full"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://ui-avatars.com/api/?name=${selectedChat.name}&background=random`;
                              }}
                            />
                            {selectedChat.isOnline && (
                              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{selectedChat.name}</h4>
                            <p className="text-xs text-green-600">
                              {selectedChat.isOnline ? 'Online' : 'Offline'}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Phone className="w-5 h-5 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Video className="w-5 h-5 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                                msg.senderId === user.id
                                  ? 'bg-blue-600 text-white rounded-br-none'
                                  : 'bg-gray-100 text-gray-900 rounded-bl-none'
                              }`}
                            >
                              <p className="text-sm">{msg.text}</p>
                              <p className={`text-xs mt-1 ${
                                msg.senderId === user.id ? 'text-blue-100' : 'text-gray-500'
                              }`}>
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-bl-none">
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Message Input */}
                      <div className="p-4 border-t">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                          <button type="button" className="p-2 hover:bg-gray-100 rounded-lg">
                            <Paperclip className="w-5 h-5 text-gray-600" />
                          </button>
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <button
                            type="submit"
                            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            <Send className="w-5 h-5" />
                          </button>
                        </form>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center">
                        <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">Your Messages</h3>
                        <p className="text-sm text-gray-500 mt-1">Select a conversation to start chatting</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======== FIXED ALUMNI DIRECTORY ======== */}
            {activeTab === 'directory' && (
              <motion.div
                key="directory"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-xl shadow-sm border p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">Alumni Directory</h2>
                        <p className="text-xs text-gray-500">Connect with {alumniList?.length || 0}+ alumni</p>
                      </div>
                    </div>
                    <img src={KIT_LOGO} alt="KIT" className="h-8 w-auto" />
                  </div>

                  {/* Search & Filters */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex-1 min-w-[200px] relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search by name, branch, or company..."
                        className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <select 
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg min-w-[120px]"
                      value={selectedBatch}
                      onChange={(e) => setSelectedBatch(e.target.value)}
                    >
                      <option value="all">All Batches</option>
                      <option value="2022">2022</option>
                      <option value="2021">2021</option>
                      <option value="2020">2020</option>
                      <option value="2019">2019</option>
                      <option value="2018">2018</option>
                    </select>
                    <select 
                      className="px-3 py-2 text-sm border border-gray-200 rounded-lg min-w-[120px]"
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                    >
                      <option value="all">All Branches</option>
                      <option value="Computer Science">CS</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="Mechanical">MECH</option>
                      <option value="Civil">CIVIL</option>
                    </select>
                  </div>

                  {/* Alumni Grid */}
                  {alumniList && alumniList.length > 0 ? (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {filteredAlumni.map((alumni) => alumni && (
                          <div key={alumni.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition">
                            <div className="flex flex-col items-center text-center">
                              <div className="relative">
                                <img 
                                  src={alumni.profileImage} 
                                  alt={alumni.name} 
                                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://ui-avatars.com/api/?name=${alumni.name}&background=random`;
                                  }}
                                />
                                {alumni.isOnline && (
                                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                                )}
                              </div>
                              <h3 className="font-medium text-gray-900 text-sm mt-2">{alumni.name}</h3>
                              <p className="text-xs text-gray-600 mt-0.5">{alumni.position || 'Alumni'}</p>
                              <p className="text-xs text-gray-500">{alumni.company || 'KITCOEK'}</p>
                              <p className="text-xs text-gray-400 mt-1">{alumni.branch} • {alumni.batch}</p>
                              
                              <div className="flex gap-1 mt-3 w-full">
                                <button
                                  onClick={() => handleConnect(alumni.id)}
                                  className="flex-1 px-2 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition"
                                >
                                  Connect
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedChat({
                                      id: `chat-${alumni.id}`,
                                      userId: alumni.id,
                                      name: alumni.name,
                                      image: alumni.profileImage,
                                      isOnline: alumni.isOnline
                                    });
                                    setActiveTab('chat');
                                  }}
                                  className="px-2 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition"
                                >
                                  <MessageSquare className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {filteredAlumni.length === 0 && (
                        <div className="text-center py-8">
                          <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-500">No alumni match your search</p>
                          <button 
                            onClick={() => {
                              setSearchTerm('');
                              setSelectedBatch('all');
                              setSelectedBranch('all');
                            }}
                            className="mt-2 text-sm text-blue-600 hover:text-blue-700"
                          >
                            Clear filters
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Users className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500">Loading alumni directory...</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======== NOTIFICATIONS ======== */}
            {activeTab === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
                  {canSendNotification && (
                    <button
                      onClick={() => setShowSendNotification(true)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                    >
                      <Bell className="w-4 h-4" />
                      Send Notification
                    </button>
                  )}
                </div>

                {showSendNotification && (
                  <div className="bg-white rounded-xl shadow-sm border p-5 mb-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Send Announcement</h3>
                    <form onSubmit={handleSendNotification}>
                      <textarea
                        value={notificationMessage}
                        onChange={(e) => setNotificationMessage(e.target.value)}
                        placeholder="Type your announcement..."
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3"
                        required
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                        >
                          Send to All
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSendNotification(false)}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border">
                  {notifications.length > 0 ? (
                    <div className="divide-y">
                      {notifications.map((notif, i) => (
                        <div key={i} className="p-4 hover:bg-gray-50">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              notif.type === 'JOB_ALERT' ? 'bg-blue-100' :
                              notif.type === 'EVENT_UPDATE' ? 'bg-green-100' :
                              notif.type === 'ADMIN_ALERT' ? 'bg-purple-100' : 'bg-gray-100'
                            }`}>
                              {notif.type === 'JOB_ALERT' && <Briefcase className="w-4 h-4 text-blue-600" />}
                              {notif.type === 'EVENT_UPDATE' && <Calendar className="w-4 h-4 text-green-600" />}
                              {notif.type === 'ADMIN_ALERT' && <Shield className="w-4 h-4 text-purple-600" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-800">{notif.message}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(notif.createdAt).toLocaleString()}
                              </p>
                            </div>
                            {!notif.isRead && (
                              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No notifications yet</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======== PROFILE ======== */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className={`h-32 bg-gradient-to-r ${
                    role === 'ADMIN' ? 'from-purple-600 to-purple-700' :
                    role === 'TEACHER' ? 'from-blue-600 to-blue-700' : 'from-green-600 to-green-700'
                  } relative`}>
                    <button className="absolute bottom-4 right-4 px-3 py-1.5 bg-white/20 backdrop-blur text-white rounded-lg text-xs font-medium hover:bg-white/30 flex items-center gap-1">
                      <Camera className="w-3 h-3" />
                      Change Cover
                    </button>
                  </div>
                  
                  <div className="px-6 pb-6">
                    <div className="flex items-end -mt-12 mb-4">
                      <div className="relative">
                        <div className={`w-24 h-24 bg-gradient-to-br ${
                          role === 'ADMIN' ? 'from-purple-500 to-purple-600' :
                          role === 'TEACHER' ? 'from-blue-500 to-blue-600' : 'from-green-500 to-green-600'
                        } rounded-xl border-4 border-white shadow-lg flex items-center justify-center text-white text-3xl font-bold`}>
                          {user?.name?.charAt(0) || 'U'}
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-white">
                          <Camera className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                      <div className="ml-4 flex-1">
                        <h2 className="text-2xl font-bold text-gray-900">{user?.name || 'User'}</h2>
                        <p className="text-gray-600">{profile?.branch || 'Computer Science'} • Batch {profile?.batch || '2020'}</p>
                      </div>
                      <button
                        onClick={() => {
                          const newBio = prompt('Enter your bio:', profile?.bio || '');
                          if (newBio !== null) {
                            handleUpdateProfile({ bio: newBio });
                          }
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit Profile
                      </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 pt-4 border-t">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">About</h3>
                        <p className="text-sm text-gray-600">{profile?.bio || 'KITCOEK Alumni'}</p>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {profile?.skills?.length > 0 ? (
                            profile.skills.map((s, i) => (
                              <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">{s}</span>
                            ))
                          ) : (
                            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                              <PlusCircle className="w-3 h-3" />
                              Add Skills
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">Contact</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            {user?.email || 'user@alumni.com'}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            +91 98765 43210
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======== ANALYTICS (Admin Only) ======== */}
            {activeTab === 'analytics' && isAdmin && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-xl shadow-sm border p-5">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Analytics Dashboard</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-8 h-8 text-gray-400" />
                      <span className="ml-2 text-gray-500">Alumni Growth Chart</span>
                    </div>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <PieChart className="w-8 h-8 text-gray-400" />
                      <span className="ml-2 text-gray-500">Branch Distribution</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======== APPROVALS (Admin Only) ======== */}
            {activeTab === 'approvals' && isAdmin && (
              <motion.div
                key="approvals"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-xl shadow-sm border p-5">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Pending Approvals</h2>
                  <div className="space-y-3">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">New Alumni #{i}</h4>
                            <p className="text-xs text-gray-600">Computer Science • Batch 2024</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700">Approve</button>
                          <button className="px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-xs font-medium hover:bg-red-200">Reject</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======== SETTINGS ======== */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-white rounded-xl shadow-sm border p-5">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Settings</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">Profile Information</h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Display Name</label>
                          <input 
                            type="text" 
                            defaultValue={user?.name} 
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" 
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Email</label>
                          <input 
                            type="email" 
                            defaultValue={user?.email} 
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" 
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">Notifications</h3>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                          <span className="text-sm text-gray-700">Email notifications</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                          <span className="text-sm text-gray-700">Job alerts</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                          <span className="text-sm text-gray-700">Event reminders</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">Privacy</h3>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded text-blue-600" defaultChecked />
                          <span className="text-sm text-gray-700">Show profile to alumni</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded text-blue-600" />
                          <span className="text-sm text-gray-700">Show email address</span>
                        </label>
                      </div>
                    </div>

                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                      Save Changes
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;