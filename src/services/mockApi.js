// services/mockApi.js
class MockApiService {
  constructor() {
    // Initialize collections in session storage
    if (!sessionStorage.getItem('profiles')) {
      sessionStorage.setItem('profiles', JSON.stringify([]));
    }
    if (!sessionStorage.getItem('jobs')) {
      sessionStorage.setItem('jobs', JSON.stringify(this.getInitialJobs()));
    }
    if (!sessionStorage.getItem('events')) {
      sessionStorage.setItem('events', JSON.stringify(this.getInitialEvents()));
    }
    if (!sessionStorage.getItem('notifications')) {
      sessionStorage.setItem('notifications', JSON.stringify([]));
    }
  }

  // Initial mock data
  getInitialJobs() {
    return [
      {
        id: '1',
        title: 'Software Engineer',
        companyName: 'Google',
        location: 'Bangalore',
        jobType: 'FULL_TIME',
        experienceLevel: 'ENTRY',
        description: 'Join our amazing team!',
        requirements: ['React', 'Node.js', 'MongoDB'],
        skills: ['JavaScript', 'React'],
        salaryMin: 1200000,
        salaryMax: 1800000,
        applyLink: 'https://careers.google.com',
        contactEmail: 'careers@google.com',
        createdAt: new Date().toISOString(),
        createdBy: 'admin1',
        isActive: true
      },
      {
        id: '2',
        title: 'Frontend Developer',
        companyName: 'Microsoft',
        location: 'Hyderabad',
        jobType: 'FULL_TIME',
        experienceLevel: 'MID',
        description: 'Build amazing products',
        requirements: ['React', 'TypeScript', 'Azure'],
        skills: ['React', 'TypeScript'],
        salaryMin: 1500000,
        salaryMax: 2200000,
        applyLink: 'https://careers.microsoft.com',
        contactEmail: 'hire@microsoft.com',
        createdAt: new Date().toISOString(),
        createdBy: 'admin1',
        isActive: true
      }
    ];
  }

  getInitialEvents() {
    return [
      {
        id: '1',
        title: 'Tech Symposium 2024',
        description: 'Annual tech event',
        eventType: 'OFFLINE',
        venueName: 'Main Auditorium',
        venueAddress: 'Campus',
        meetingLink: null,
        startTime: new Date(Date.now() + 86400000).toISOString(),
        endTime: new Date(Date.now() + 172800000).toISOString(),
        maxParticipants: 500,
        bannerImageUrl: 'https://via.placeholder.com/1200x400',
        registrationLink: 'https://forms.google.com',
        isActive: true,
        createdBy: 'admin1'
      }
    ];
  }

  // ============ PROFILE SERVICE ============
  async getMyProfile() {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    const profiles = JSON.parse(sessionStorage.getItem('profiles') || '[]');
    const myProfile = profiles.find(p => p.userId === user.id);
    
    if (!myProfile) {
      // Create default profile
      const defaultProfile = {
        id: Date.now().toString(),
        userId: user.id,
        fullName: user.name || '',
        bio: 'Alumni member',
        branch: 'Computer Science',
        batch: 2024,
        skills: [],
        experience: '',
        profileImageUrl: 'https://via.placeholder.com/150',
        createdAt: new Date().toISOString()
      };
      profiles.push(defaultProfile);
      sessionStorage.setItem('profiles', JSON.stringify(profiles));
      return defaultProfile;
    }
    
    return myProfile;
  }

  async updateProfile(profileData) {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    const profiles = JSON.parse(sessionStorage.getItem('profiles') || '[]');
    let updatedProfile = null;
    
    const index = profiles.findIndex(p => p.userId === user.id);
    if (index !== -1) {
      profiles[index] = { ...profiles[index], ...profileData };
      updatedProfile = profiles[index];
    } else {
      updatedProfile = {
        id: Date.now().toString(),
        userId: user.id,
        ...profileData,
        createdAt: new Date().toISOString()
      };
      profiles.push(updatedProfile);
    }
    
    sessionStorage.setItem('profiles', JSON.stringify(profiles));
    return updatedProfile;
  }

  async getProfileByUserId(userId) {
    const profiles = JSON.parse(sessionStorage.getItem('profiles') || '[]');
    return profiles.find(p => p.userId === userId);
  }

  // ============ JOB SERVICE ============
  async createJob(jobData) {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    const jobs = JSON.parse(sessionStorage.getItem('jobs') || '[]');
    
    const newJob = {
      id: Date.now().toString(),
      ...jobData,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    jobs.push(newJob);
    sessionStorage.setItem('jobs', JSON.stringify(jobs));
    return newJob;
  }

  async getAllJobs() {
    const jobs = JSON.parse(sessionStorage.getItem('jobs') || '[]');
    return jobs.filter(job => job.isActive);
  }

  async getJobById(id) {
    const jobs = JSON.parse(sessionStorage.getItem('jobs') || '[]');
    return jobs.find(job => job.id === id);
  }

  async deleteJob(id) {
    const jobs = JSON.parse(sessionStorage.getItem('jobs') || '[]');
    const index = jobs.findIndex(job => job.id === id);
    
    if (index !== -1) {
      // Soft delete
      jobs[index].isActive = false;
      sessionStorage.setItem('jobs', JSON.stringify(jobs));
      return { success: true };
    }
    return { success: false };
  }

  // ============ EVENT SERVICE ============
  async createEvent(eventData) {
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    const events = JSON.parse(sessionStorage.getItem('events') || '[]');
    
    const newEvent = {
      id: Date.now().toString(),
      ...eventData,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      isActive: true
    };
    
    events.push(newEvent);
    sessionStorage.setItem('events', JSON.stringify(events));
    return newEvent;
  }

  async getAllEvents() {
    const events = JSON.parse(sessionStorage.getItem('events') || '[]');
    return events.filter(event => event.isActive);
  }

  async getEventById(id) {
    const events = JSON.parse(sessionStorage.getItem('events') || '[]');
    return events.find(event => event.id === id);
  }

  async deleteEvent(id) {
    const events = JSON.parse(sessionStorage.getItem('events') || '[]');
    const index = events.findIndex(event => event.id === id);
    
    if (index !== -1) {
      events[index].isActive = false;
      sessionStorage.setItem('events', JSON.stringify(events));
      return { success: true };
    }
    return { success: false };
  }

  // ============ NOTIFICATION SERVICE ============
  async sendNotification(notificationData) {
    const notifications = JSON.parse(sessionStorage.getItem('notifications') || '[]');
    
    const newNotification = {
      id: Date.now().toString(),
      ...notificationData,
      createdAt: new Date().toISOString(),
      isRead: false
    };
    
    notifications.push(newNotification);
    sessionStorage.setItem('notifications', JSON.stringify(notifications));
    return newNotification;
  }

  async getUserNotifications(userId) {
    const notifications = JSON.parse(sessionStorage.getItem('notifications') || '[]');
    return notifications.filter(n => n.userId === userId);
  }

  async markAsRead(notificationId) {
    const notifications = JSON.parse(sessionStorage.getItem('notifications') || '[]');
    const index = notifications.findIndex(n => n.id === notificationId);
    
    if (index !== -1) {
      notifications[index].isRead = true;
      sessionStorage.setItem('notifications', JSON.stringify(notifications));
      return notifications[index];
    }
    return null;
  }
}

export default new MockApiService();