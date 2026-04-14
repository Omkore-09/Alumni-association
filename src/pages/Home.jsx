// src/pages/Home.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, Briefcase, Calendar, Award, 
  ArrowRight, TrendingUp, BookOpen, 
  MapPin, ChevronRight, Star, Globe,
  GraduationCap, Building2, Zap
} from 'lucide-react';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animation variants
  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* 🎯 NAVBAR - Modern Glassmorphism */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img src="/kitlogo.png" className="h-12" />
              
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition font-medium">About</a>
              <a href="#events" className="text-gray-700 hover:text-blue-600 transition font-medium">Events</a>
              <a href="#alumni" className="text-gray-700 hover:text-blue-600 transition font-medium">Alumni</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition font-medium">Contact</a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-4">
              <Link 
                to="/login" 
                className="px-5 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 font-medium"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content - With top padding for fixed navbar */}
      <div className="pt-20">
        
        {/* 🚀 HERO SECTION - Modern & Dynamic */}
        <section id="home" className="relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>

          <div className="container mx-auto px-6 py-16 relative">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              
              {/* Left Content */}
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-semibold">40+ Years of Excellence</span>
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                    Stay Connected,
                  </span>
                  <br />
                  <span className="text-gray-900">Grow Together.</span>
                </h1>
                
                <p className="text-xl text-gray-600 mt-6 max-w-xl">
                  Join the vibrant community of <span className="font-semibold text-blue-600">12,000+ KITCOEK alumni</span> 
                  worldwide. Reconnect, collaborate, and create opportunities.
                </p>

                {/* Stats */}
                <div className="flex gap-8 mt-8">
                  <div>
                    <p className="text-3xl font-bold text-gray-900">40+</p>
                    <p className="text-gray-600">Years Legacy</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-gray-900">12K+</p>
                    <p className="text-gray-600">Alumni</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-gray-900">200+</p>
                    <p className="text-gray-600">Recruiters</p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-4 mt-10">
                  <Link
                    to="/register"
                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center gap-2"
                  >
                    Join Network
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                  </Link>
                  <a
                    href="#about"
                    className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold border-2 border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
                  >
                    Learn More
                  </a>
                </div>
              </motion.div>

              {/* Right - Hero Image */}
              <motion.div 
                className="flex-1 relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-2xl opacity-20"></div>
                  <img
                    src="https://kitcoek.s3.amazonaws.com/flyer/2025-02-21T04%3A21%3A44.657Z-0.jpg"
                    alt="KITCOEK Alumni"
                    className="relative rounded-3xl shadow-2xl w-full object-cover"
                  />
                  
                  {/* Floating Card */}
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 backdrop-blur-sm bg-white/90">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">New Members</p>
                        <p className="text-2xl font-bold text-gray-900">+247 this week</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 🏢 ABOUT KITCOEK */}
        <section id="about" className="container mx-auto px-6 py-24">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-6">
                <Building2 className="w-4 h-4" />
                <span className="text-sm font-semibold">Since 1983</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                About <span className="text-blue-600">KITCOEK</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Kolhapur Institute of Technology's College of Engineering (KITCOEK), established 
                in 1983, is one of Maharashtra's leading autonomous engineering institutions. 
                With state-of-the-art facilities, strong industry collaboration, and a legacy of excellence, 
                KITCOEK has consistently nurtured engineers, innovators, leaders, and entrepreneurs.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">NAAC A+ Grade</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Globe className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Autonomous</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
              <img
                src="https://kitcoek.s3.ap-south-1.amazonaws.com/flyer/2025-02-21T04%3A25%3A52.568Z-8.jpg"
                alt="KITCOEK Campus"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* 💼 WHY JOIN - Feature Cards */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-24">
          <div className="container mx-auto px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Join the <span className="text-blue-600">Alumni Network?</span>
              </h2>
              <p className="text-xl text-gray-600">
                Exclusive benefits and opportunities for our community members
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8 mt-16"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "Reconnect",
                  desc: "Find batchmates, seniors, and expand your professional network",
                  color: "blue",
                  stats: "10,000+ connections"
                },
                {
                  icon: <Briefcase className="w-8 h-8" />,
                  title: "Opportunities",
                  desc: "Exclusive job postings, internships, and mentorship programs",
                  color: "indigo",
                  stats: "500+ jobs posted"
                },
                {
                  icon: <Award className="w-8 h-8" />,
                  title: "Give Back",
                  desc: "Guest lectures, donations, and supporting student innovation",
                  color: "purple",
                  stats: "100+ mentors"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-${item.color}-50 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  <div className={`relative w-16 h-16 bg-${item.color}-100 rounded-2xl flex items-center justify-center text-${item.color}-600 mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    {item.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <TrendingUp className={`w-4 h-4 text-${item.color}-500`} />
                    <span>{item.stats}</span>
                  </div>
                  
                  <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ChevronRight className={`w-6 h-6 text-${item.color}-500`} />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 📊 STATS SECTION - Animated */}
        <section className="container mx-auto px-6 py-24">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 shadow-2xl">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                { value: "40+", label: "Years of Legacy", icon: <Award className="w-6 h-6" /> },
                { value: "12K+", label: "Alumni", icon: <Users className="w-6 h-6" /> },
                { value: "200+", label: "Recruiters", icon: <Building2 className="w-6 h-6" /> },
                { value: "50+", label: "Annual Events", icon: <Calendar className="w-6 h-6" /> }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center text-white"
                >
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      {stat.icon}
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
                  <p className="text-blue-100">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 🎪 EVENTS SECTION */}
        <section id="events" className="bg-gray-50 py-24">
          <div className="container mx-auto px-6">
            <motion.div 
              className="flex justify-between items-end mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-semibold">Don't Miss Out</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900">Upcoming Events</h2>
              </div>
              <Link to="/events" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                {
                  title: "Alumni Meet 2025",
                  date: "10 Jan 2025",
                  location: "KIT Auditorium",
                  type: "OFFLINE",
                  color: "blue",
                  attendees: 450
                },
                {
                  title: "Tech Summit",
                  date: "15 Feb 2025",
                  location: "Seminar Hall",
                  type: "HYBRID",
                  color: "indigo",
                  attendees: 300
                },
                {
                  title: "Guest Talk Series",
                  date: "20 Mar 2025",
                  location: "Virtual Event",
                  type: "ONLINE",
                  color: "purple",
                  attendees: 1000
                }
              ].map((event, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className={`w-12 h-12 bg-${event.color}-100 rounded-xl flex items-center justify-center text-${event.color}-600 mb-4`}>
                    <Calendar className="w-6 h-6" />
                  </div>
                  
                  <span className={`inline-block px-3 py-1 bg-${event.color}-100 text-${event.color}-700 rounded-full text-xs font-semibold mb-3`}>
                    {event.type}
                  </span>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{event.attendees}+ attending</span>
                    </div>
                  </div>
                  
                  <button className="w-full mt-4 px-4 py-2 border-2 border-gray-200 rounded-xl text-gray-700 font-semibold group-hover:border-blue-500 group-hover:text-blue-600 transition-all duration-300">
                    Register Now
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 👥 FEATURED ALUMNI */}
        <section id="alumni" className="container mx-auto px-6 py-24">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="text-blue-600">Alumni Stories</span>
            </h2>
            <p className="text-xl text-gray-600">
              Inspiring journeys of our alumni making an impact worldwide
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                name: "Rohit Desai",
                role: "Lead Engineer at Google",
                desc: "From KIT to Silicon Valley – Leading AI/ML initiatives at Google",
                location: "California, USA",
                image: "https://randomuser.me/api/portraits/men/32.jpg"
              },
              {
                name: "Sneha Patil",
                role: "Data Scientist at Amazon",
                desc: "Empowering women in technology, mentor for 100+ students",
                location: "Seattle, USA",
                image: "https://randomuser.me/api/portraits/women/44.jpg"
              },
              {
                name: "Aniket Kulkarni",
                role: "Founder, TechNova AI",
                desc: "Building next-gen AI solutions, Forbes 30 Under 30",
                location: "Bangalore, India",
                image: "https://randomuser.me/api/portraits/men/75.jpg"
              }
            ].map((alumni, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-blue-50 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                      <img 
                        src={alumni.image} 
                        alt={alumni.name}
                        className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                      />
                    </div>
                  </div>
                  
                  <div className="text-center mt-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{alumni.name}</h3>
                    <p className="text-blue-600 font-semibold mb-2">{alumni.role}</p>
                    <p className="text-gray-600 text-sm mb-3">{alumni.desc}</p>
                    <div className="flex items-center justify-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{alumni.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-center gap-2 mt-6">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 🗣️ TESTIMONIALS */}
        <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-24">
          <div className="container mx-auto px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-semibold">Alumni Testimonials</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                What Our <span className="text-pink-600">Alumni Say</span>
              </h2>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                {
                  msg: "KIT shaped my career and gave me lifelong friends. The alumni network opened doors I never imagined.",
                  name: "Asha Patil",
                  role: "ML Engineer, Google",
                  rating: 5,
                  image: "https://randomuser.me/api/portraits/women/68.jpg"
                },
                {
                  msg: "Through the alumni network, I found my dream job at BOSCH. Grateful to the KIT community!",
                  name: "Rohan Deshmukh",
                  role: "Senior Engineer, BOSCH",
                  rating: 5,
                  image: "https://randomuser.me/api/portraits/men/46.jpg"
                },
                {
                  msg: "Proud to see KITCOEK grow stronger every year. The alumni association is truly world-class.",
                  name: "Sneha Khot",
                  role: "Architect, L&T",
                  rating: 5,
                  image: "https://randomuser.me/api/portraits/women/50.jpg"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 relative"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-tr-3xl rounded-bl-3xl"></div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 italic">"{testimonial.msg}"</p>
                  
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-semibold">Verified Alumni</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 📰 LATEST NEWS */}
        <section className="container mx-auto px-6 py-24">
          <motion.div 
            className="flex justify-between items-end mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm font-semibold">Latest Updates</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900">News & Announcements</h2>
            </div>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                title: "KIT's IRF Launches AMA Series with Session on Startup Registration",
                desc: "First Ask Me Anything Session focusing on startup registration, audit, and compliance for aspiring entrepreneurs.",
                image: "https://kitcoek.s3.ap-south-1.amazonaws.com/newsAndEvents/2025-11-15T04%3A35%3A47.391Z-KIT%20IRF%20Launches%20AMA%20Series.jpeg",
                date: "2 days ago",
                category: "Event"
              },
              {
                title: "KITAA CONNECT – Monthly Alumni Talk Series",
                desc: "500+ alumni reunited for the grand networking event featuring industry leaders and successful entrepreneurs.",
                image: "https://kitcoek.s3.amazonaws.com/newsAndEvents/2025-10-01T06%3A07%3A25.047Z-KITA%20Talk.jpeg",
                date: "1 week ago",
                category: "Talk Series"
              }
            ].map((news, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                    {news.category}
                  </span>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{news.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {news.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {news.desc}
                  </p>
                  
                  <button className="text-blue-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 🎯 PRINCIPAL MESSAGE */}
        <section className="bg-gradient-to-r from-blue-900 to-indigo-900 py-24">
          <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-4xl mx-auto text-center text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <GraduationCap className="w-12 h-12" />
              </div>
              
              <h2 className="text-4xl font-bold mb-6">Message from the Principal</h2>
              
              <p className="text-2xl font-light italic mb-8">
                "Our alumni are our pride. Each success story reflects the excellence of KITCOEK 
                and inspires current students to achieve greatness. We aim to strengthen alumni 
                engagement through collaboration, mentorship, and lifelong connections."
              </p>
              
              <div>
                <p className="text-2xl font-bold">Dr. M. M. Shah</p>
                <p className="text-blue-200 mt-2">Principal, KITCOEK</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 📞 CTA SECTION */}
        <section className="container mx-auto px-6 py-24">
          <motion.div 
            className="relative bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-16 text-center text-white overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
            </div>
            
            <div className="relative">
              <h3 className="text-4xl font-bold mb-4">Ready to Reconnect?</h3>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of alumni who are already part of our growing community
              </p>
              
              <div className="flex gap-4 justify-center">
                <Link
                  to="/register"
                  className="group px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  Join Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 📌 FOOTER */}
        <footer className="bg-gray-900 text-white pt-16 pb-8">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold">AlumniConnect</span>
                </div>
                <p className="text-gray-400 mb-6">
                  Strengthening the bond between KITCOEK and its global alumni community.
                </p>
                <div className="flex gap-4">
                  {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                    <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300">
                      <span className="sr-only">{social}</span>
                    </a>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                <ul className="space-y-3">
                  {['About Us', 'Events', 'Jobs', 'Alumni Directory', 'Contact'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-400 hover:text-white transition flex items-center gap-2">
                        <ChevronRight className="w-4 h-4" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-6">Resources</h4>
                <ul className="space-y-3">
                  {['Mentorship', 'Career Services', 'Newsletter', 'Give Back', 'FAQs'].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-400 hover:text-white transition flex items-center gap-2">
                        <ChevronRight className="w-4 h-4" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-6">Contact</h4>
                <ul className="space-y-3 text-gray-400">
                  <li>KIT's College of Engineering</li>
                  <li>Kolhapur, Maharashtra 416234</li>
                  <li>alumni@kitcoek.in</li>
                  <li>+91 231 1234 5678</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>&copy; 2024 KITCOEK Alumni Association. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}