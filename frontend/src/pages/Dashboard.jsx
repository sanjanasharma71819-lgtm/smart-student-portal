import React, { useEffect, useState } from 'react';
import { dashboardService, externalService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Users, BookOpen, MessageSquare, ShieldCheck, CloudSun, Quote, Calendar, Activity } from 'lucide-react';
import DashboardCharts from '../components/DashboardCharts';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [courseStats, setCourseStats] = useState([]);
  const [activities, setActivities] = useState([]);
  const [weather, setWeather] = useState(null);
  const [quote, setQuote] = useState(null);

  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [dashboardRes, weatherRes, quoteRes] = await Promise.all([
          dashboardService.getStats(),
          externalService.getWeather(),
          externalService.getQuote(),
        ]);

        if (dashboardRes.data.success) {
          const { stats: fetchedStats, courseStats: fetchedChart, recentActivities } = dashboardRes.data;
          setStats(fetchedStats);
          setCourseStats(fetchedChart);
          setActivities(recentActivities);
        }

        if (weatherRes.data.success) {
          setWeather(weatherRes.data.weather);
        }

        if (quoteRes.data.success) {
          setQuote(quoteRes.data.quote);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err.message);
        setToastType('error');
        setToastMessage('Could not retrieve latest analytics feed.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Spinner fullPage />;
  }

  return (
    <div className="container-fluid px-4 py-4">
      {/* Top Banner */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            Welcome back, <span className="text-gradient">{user?.name}</span>
          </h2>
          <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>Here is a summary of the Smart Student Portal metrics today.</p>
        </div>
        <div className="d-flex align-items-center gap-2 text-muted glass-panel py-2 px-3" style={{ fontSize: '0.85rem' }}>
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="row g-4 mb-4">
        {/* Total Students */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="glass-panel p-4 hover-up d-flex align-items-center justify-content-between" style={{ border: '1px solid var(--glass-border)' }}>
            <div>
              <span className="text-muted fw-medium d-block mb-1" style={{ fontSize: '0.85rem' }}>Total Students</span>
              <h3 className="display-6 fw-bold mb-0 text-gradient">{stats?.totalStudents || 0}</h3>
            </div>
            <div className="btn btn-glass p-3 rounded-circle text-primary" style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
              <Users size={24} />
            </div>
          </div>
        </div>

        {/* Total Courses */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="glass-panel p-4 hover-up d-flex align-items-center justify-content-between" style={{ border: '1px solid var(--glass-border)' }}>
            <div>
              <span className="text-muted fw-medium d-block mb-1" style={{ fontSize: '0.85rem' }}>Total Courses</span>
              <h3 className="display-6 fw-bold mb-0 text-gradient">{stats?.totalCourses || 0}</h3>
            </div>
            <div className="btn btn-glass p-3 rounded-circle text-success" style={{ background: 'rgba(16, 185, 129, 0.08)' }}>
              <BookOpen size={24} />
            </div>
          </div>
        </div>

        {/* Inquiries */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="glass-panel p-4 hover-up d-flex align-items-center justify-content-between" style={{ border: '1px solid var(--glass-border)' }}>
            <div>
              <span className="text-muted fw-medium d-block mb-1" style={{ fontSize: '0.85rem' }}>Contact Inquiries</span>
              <h3 className="display-6 fw-bold mb-0 text-gradient">{stats?.totalInquiries || 0}</h3>
            </div>
            <div className="btn btn-glass p-3 rounded-circle text-info" style={{ background: 'rgba(6, 182, 212, 0.08)' }}>
              <MessageSquare size={24} />
            </div>
          </div>
        </div>

        {/* Portal Users */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="glass-panel p-4 hover-up d-flex align-items-center justify-content-between" style={{ border: '1px solid var(--glass-border)' }}>
            <div>
              <span className="text-muted fw-medium d-block mb-1" style={{ fontSize: '0.85rem' }}>System Accounts</span>
              <h3 className="display-6 fw-bold mb-0 text-gradient">{stats?.totalUsers || 0}</h3>
            </div>
            <div className="btn btn-glass p-3 rounded-circle text-warning" style={{ background: 'rgba(245, 158, 11, 0.08)' }}>
              <ShieldCheck size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Widgets row */}
      <div className="row g-4 mb-4">
        {/* Quote Card */}
        <div className="col-12 col-md-6">
          <div className="glass-panel p-4 h-100 quote-widget d-flex flex-column" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-3 text-primary">
              <Quote size={20} />
              <h5 className="mb-0 fw-semibold text-gradient font-heading">Daily Quote</h5>
            </div>
            {quote ? (
              <div className="flex-grow-1 d-flex flex-column justify-content-between mt-2">
                <p className="fst-italic text-muted mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                  "{quote.text}"
                </p>
                <div className="text-end text-gradient fw-medium">
                  &mdash; {quote.author || 'Unknown'}
                </div>
              </div>
            ) : (
              <p className="text-muted">Failed to retrieve quote details.</p>
            )}
          </div>
        </div>

        {/* Weather Card */}
        <div className="col-12 col-md-6">
          <div className="glass-panel p-4 h-100 d-flex flex-column" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-3 text-info">
              <CloudSun size={20} />
              <h5 className="mb-0 fw-semibold text-gradient font-heading">Current Weather</h5>
            </div>
            {weather ? (
              <div className="flex-grow-1 d-flex align-items-center justify-content-around mt-2">
                <div className="text-center">
                  <h3 className="fw-bold mb-0 text-gradient">{Math.round(weather.temp)}°C</h3>
                  <span className="text-muted" style={{ fontSize: '0.78rem' }}>{weather.source}</span>
                </div>
                <div className="border-start ps-4 py-1" style={{ borderColor: 'var(--border-color)' }}>
                  <h6 className="mb-1 fw-semibold">{weather.condition}</h6>
                  <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>Humidity: {weather.humidity}%</p>
                  <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>Wind: {weather.windSpeed} m/s</p>
                </div>
              </div>
            ) : (
              <p className="text-muted">Failed to retrieve weather details.</p>
            )}
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="mb-4">
        <DashboardCharts data={courseStats} />
      </div>

      {/* Recent Activity List */}
      <div className="row">
        <div className="col-12">
          <div className="glass-panel p-4" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-4 text-gradient">
              <Activity size={20} className="text-primary" />
              <h5 className="mb-0 fw-bold">Recent System Activity</h5>
            </div>
            
            {activities.length > 0 ? (
              <div className="list-group list-group-flush" style={{ background: 'transparent' }}>
                {activities.map((act, index) => (
                  <div
                    key={index}
                    className="list-group-item bg-transparent d-flex justify-content-between align-items-start py-3 px-0 border-bottom"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    <div>
                      <p className="mb-1 text-muted" style={{ fontSize: '0.92rem' }}>{act.message}</p>
                      <span className="badge bg-secondary-subtle text-secondary" style={{ fontSize: '0.74rem' }}>{act.type.toUpperCase().replace('_', ' ')}</span>
                    </div>
                    <span className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {new Date(act.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted mb-0 text-center py-4">No recent activity found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Warnings Toast */}
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />
    </div>
  );
};

export default Dashboard;
