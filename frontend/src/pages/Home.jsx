import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { externalService } from '../services/api';
import { Shield, BookOpen, UserCheck, CloudSun, Quote, ArrowRight, Activity } from 'lucide-react';
import Spinner from '../components/Spinner';

const Home = () => {
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loadingWidgets, setLoadingWidgets] = useState(true);

  useEffect(() => {
    const fetchWidgetsData = async () => {
      try {
        const weatherRes = await externalService.getWeather().catch(err => {
          console.error('Weather API error:', err.message);
          return null;
        });
        if (weatherRes?.data?.success && weatherRes.data.weather) {
          setWeather(weatherRes.data.weather);
        } else {
          // Frontend fallback if backend is completely offline
          setWeather({ temp: 22, condition: 'Clear Sky', source: 'Local Fallback', humidity: 50, windSpeed: 2.5 });
        }
      } catch (err) {
        console.error('Failed to load weather:', err.message);
        setWeather({ temp: 22, condition: 'Clear Sky', source: 'Local Fallback', humidity: 50, windSpeed: 2.5 });
      }

      try {
        const quoteRes = await externalService.getQuote().catch(err => {
          console.error('Quote API error:', err.message);
          return null;
        });
        if (quoteRes?.data?.success && quoteRes.data.quote) {
          setQuote(quoteRes.data.quote);
        } else {
          // Frontend fallback if backend is completely offline
          setQuote({ text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" });
        }
      } catch (err) {
        console.error('Failed to load quote:', err.message);
        setQuote({ text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" });
      }
      
      setLoadingWidgets(false);
    };

    fetchWidgetsData();
  }, []);

  return (
    <div className="container-fluid px-4 py-5">
      {/* Hero Section */}
      <div className="row justify-content-center align-items-center mb-5 animate-fade-in">
        <div className="col-lg-10">
          <div className="glass-panel p-5 text-center position-relative overflow-hidden mb-4" style={{ border: '1px solid var(--glass-border)' }}>
            {/* Absolute decorative gradient circles */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'rgba(99, 102, 241, 0.15)',
                filter: 'blur(30px)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                bottom: '-50px',
                left: '-50px',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'rgba(6, 182, 212, 0.15)',
                filter: 'blur(30px)',
              }}
            ></div>

            <h1 className="display-4 fw-extrabold mb-3">
              Manage Your Academic Future with <span className="text-gradient">Smart Portal</span>
            </h1>
            <p className="lead text-muted mx-auto mb-4" style={{ maxWidth: '700px' }}>
              A premium, high-performance Student Management System. Streamline student tracking, enrollments, credentials validation, and academic workflows under a single glassmorphic dashboard.
            </p>

            <div className="d-flex justify-content-center gap-3">
              {user ? (
                <Link to="/dashboard" className="btn btn-primary-gradient d-flex align-items-center gap-2">
                  Go to Dashboard <ArrowRight size={18} />
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn btn-glass px-4">
                    Sign In
                  </Link>
                  <Link to="/register" className="btn btn-primary-gradient px-4">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Weather & Quote Widgets Row */}
      <div className="row justify-content-center g-4 mb-5">
        <div className="col-12 col-md-5 animate-fade-in delay-1">
          <div className="glass-panel p-4 h-100 d-flex flex-column quote-widget" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-3 text-primary">
              <Quote size={20} />
              <h5 className="mb-0 fw-semibold text-gradient">Daily Inspiration</h5>
            </div>
            {loadingWidgets ? (
              <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                <Spinner />
              </div>
            ) : quote ? (
              <div className="flex-grow-1 d-flex flex-column justify-content-between mt-2">
                <p className="fst-italic text-muted mb-3" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  "{quote.text}"
                </p>
                <div className="text-end text-gradient fw-medium">
                  &mdash; {quote.author || 'Unknown'}
                </div>
              </div>
            ) : (
              <p className="text-muted">Failed to retrieve quote.</p>
            )}
          </div>
        </div>

        <div className="col-12 col-md-5 animate-fade-in delay-2">
          <div className="glass-panel p-4 h-100 d-flex flex-column" style={{ border: '1px solid var(--glass-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-3 text-info">
              <CloudSun size={20} />
              <h5 className="mb-0 fw-semibold text-gradient">Campus Weather</h5>
            </div>
            {loadingWidgets ? (
              <div className="flex-grow-1 d-flex align-items-center justify-content-center">
                <Spinner />
              </div>
            ) : weather ? (
              <div className="flex-grow-1 d-flex align-items-center justify-content-around mt-2">
                <div className="text-center">
                  <h2 className="display-5 fw-bold mb-0 text-gradient">{Math.round(weather.temp)}°C</h2>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>{weather.source}</span>
                </div>
                <div className="border-start ps-4 py-2" style={{ borderColor: 'var(--border-color)' }}>
                  <h6 className="mb-1 fw-semibold">{weather.condition}</h6>
                  <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>Humidity: {weather.humidity}%</p>
                  <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>Wind: {weather.windSpeed} m/s</p>
                </div>
              </div>
            ) : (
              <p className="text-muted">Failed to retrieve weather details.</p>
            )}
          </div>
        </div>
      </div>

      {/* Feature Cards Section */}
      <div className="row justify-content-center g-4 py-4">
        <div className="col-lg-10">
          <h3 className="mb-4 text-center fw-bold text-gradient animate-fade-in delay-3">Core Capabilities</h3>
          <div className="row g-4">
            <div className="col-md-4 animate-fade-in delay-3">
              <div className="glass-panel p-4 h-100 hover-up text-center" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-primary">
                  <Shield size={28} />
                </div>
                <h5 className="fw-bold mb-2">Secure Ecosystem</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                  JWT token verification, password cryptographic hashing, rate limit control, and HTTP-only validation.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-fade-in delay-3">
              <div className="glass-panel p-4 h-100 hover-up text-center" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-success">
                  <BookOpen size={28} />
                </div>
                <h5 className="fw-bold mb-2">Dynamic Directory</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                  Perform live searching, filter courses, view rosters page-by-page, and execute CSV or PDF exports.
                </p>
              </div>
            </div>
            <div className="col-md-4 animate-fade-in delay-3">
              <div className="glass-panel p-4 h-100 hover-up text-center" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-info">
                  <UserCheck size={28} />
                </div>
                <h5 className="fw-bold mb-2">Interactive Control</h5>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                  Admins retain direct authorization control to update student records, monitor recent updates, and edit layouts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
