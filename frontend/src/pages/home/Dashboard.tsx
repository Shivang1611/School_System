import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  UserPlus, 
  Settings, 
  GraduationCap,
  CreditCard,
  BarChart3,
  Bell,
  LogOut,
  ChevronDown,
  Sun,
  Moon,
  TrendingUp,
  Calendar,
  Award,
  Activity
} from 'lucide-react';
import logo from '../../assets/logo.jpg';

export default function Dashboard() {
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={`flex h-screen ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-slate-50 to-blue-50'} transition-all duration-500`}>
      {/* Sidebar */}
      <div className={`w-64 ${isDark ? 'bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700' : 'bg-gradient-to-b from-indigo-900 to-purple-900 shadow-2xl'} flex flex-col relative overflow-hidden transition-all duration-500`}>
       
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-400 to-purple-500 transform rotate-12 scale-150"></div>
        </div>
        
        {/* Logo Section */}
        <div className={`p-6 border-b ${isDark ? 'border-gray-700' : 'border-indigo-800/30'} relative z-10`}>
          <div className="flex items-center space-x-3">
           <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 object-cover mb-4 rounded-full shadow-md"
          />
            <div>
              <h1 className="text-lg font-bold text-white">ABC School</h1>
              <p className="text-xs text-indigo-200">Smart School management </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        
        <nav className="flex-1 py-6 relative z-10">
          <div className="px-4 space-y-2">
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-indigo-600 to-purple-600'} rounded-xl text-white shadow-lg transform hover:scale-105 transition-all duration-200`}>
              <BarChart3 size={20} />
              <span className="font-medium">Dashboard</span>
            </a>
             

            <a href="../Teacher" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <Users size={20} />
              <span>Teachers</span>
            </a>
            <a href="../Students" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <GraduationCap size={20} />
              <span>Students</span>
            </a>
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <BookOpen size={20} />
              <span>Courses</span>
            </a>
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <Calendar size={20} />
              <span>Schedule</span>
            </a>
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <Award size={20} />
              <span>Assessments</span>
            </a>
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <CreditCard size={20} />
              <span>Billing</span>
            </a>
            <a href="#" className={`flex items-center space-x-3 px-4 py-3 ${isDark ? 'text-gray-300 hover:bg-gray-700/50' : 'text-indigo-200 hover:bg-white/10'} rounded-xl transition-all duration-200 hover:transform hover:translate-x-2`}>
              <Settings size={20} />
              <span>Settings</span>
            </a>
          </div>
          
         
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className={`${isDark ? 'bg-gray-800/80 border-gray-700 backdrop-blur-xl' : 'bg-white/80 border-slate-200 backdrop-blur-xl'} border-b px-6 py-4 transition-all duration-500`}>
          <div className="flex items-center justify-between">
            <div className={`${isDark ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-200 border border-blue-700/30' : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-800 border border-indigo-200'} px-6 py-3 rounded-2xl text-sm backdrop-blur-sm`}>
              <span className="font-medium">Today:</span> {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-xl transition-all duration-300 ${isDark ? 'text-yellow-400 bg-gray-700/50 hover:bg-gray-600/50' : 'text-slate-600 bg-slate-100 hover:bg-slate-200'} transform hover:scale-110`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <div className="relative">
                <Bell className={`${isDark ? 'text-gray-400' : 'text-slate-500'} cursor-pointer hover:text-blue-500 transition-colors`} size={20} />
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-xs text-white flex items-center justify-center ">3</span>
              </div>
              <button onClick={() => navigate("/login")}className={`${isDark ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'} text-white px-6 py-2 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105`}>
                <LogOut size={16} className="inline mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mb-2`}>
                Welcome back, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Admin</span>
              </h1>
              <p className={`${isDark ? 'text-gray-400' : 'text-slate-600'} text-lg`}>Here's what's happening at your school today</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-orange-700'}`}>Total Students</p>
                    <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-orange-900'} mt-1`}>2,847</p>
                    <p className="text-sm text-green-500 mt-1">↗ 12% this month</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                    <GraduationCap className="text-white" size={28} />
                  </div>
                </div>
              </div>

              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Active Teachers</p>
                    <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mt-1`}>156</p>
                    <p className="text-sm text-green-500 mt-1">↗ 8% this month</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <Users className="text-white" size={28} />
                  </div>
                </div>
              </div>

              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Course Completion</p>
                    <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mt-1`}>94.2%</p>
                    <p className="text-sm text-green-500 mt-1">↗ 3% this week</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="text-white" size={28} />
                  </div>
                </div>
              </div>

              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>System Performance</p>
                    <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mt-1`}>99.8%</p>
                    <p className="text-sm text-green-500 mt-1">All systems operational</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center">
                    <Activity className="text-white" size={28} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Add Students Card */}
              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-orange-50 border-orange-200'} rounded-2xl border p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group`}>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <UserPlus className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mb-3`}>Enroll Students</h3>
                     <p
                      className={`${
                        isDark ? "text-gray-400" : "text-slate-600"
                      } text-sm leading-relaxed mb-4`}
                    >
                     Lorem ipsum dolor sit amet consectetur, adipisicing elit. Delectus explicabo iure in tempore dolor pariatur itaque voluptatem incidunt unde sapiente?
                    </p>
                    <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                      Start Enrollment
                    </button>
                  </div>
                </div>
              </div>

              {/* Add Teachers Card */}
              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group`}>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Users className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mb-3`}>Manage Faculty</h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-slate-600'} text-sm leading-relaxed mb-4`}>
                      Advanced teacher management with performance analytics, automated scheduling, and professional development tracking.
                    </p>
                    <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                      Manage Teachers
                    </button>
                  </div>
                </div>
              </div>

              {/* Add Courses Card */}
              <div className={`${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700' : 'bg-gradient-to-br from-white to-slate-50 border-slate-200'} rounded-2xl border p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group`}>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <BookOpen className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'} mb-3`}>Course Builder</h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-slate-600'} text-sm leading-relaxed mb-4`}>
                      Create interactive courses with AI assistance, multimedia content, and real-time collaboration tools for modern education.
                    </p>
                    <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                      Build Course
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

      
      </div>
    </div>
  );
}