import React from 'react';
import { Award, Target, Heart, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-2 fw-semibold">About Our System</span>
            <h1 className="fw-extrabold mb-3">Empowering Education Through <span className="text-gradient">Technology</span></h1>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '650px' }}>
              The Smart Student Management Portal is an enterprise-grade platform built to simplify academic administration, tracking, and student registry management.
            </p>
          </div>

          {/* Main Info */}
          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="glass-panel p-4 h-100" style={{ border: '1px solid var(--glass-border)' }}>
                <h4 className="fw-bold mb-3 d-flex align-items-center gap-2 text-gradient">
                  <Target size={22} className="text-primary" />
                  Our Mission
                </h4>
                <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
                  Our mission is to establish a secure, lightning-fast, and responsive MERN stack student directory. We seek to reduce administrative overhead for colleges, institutes, and training centers by providing robust APIs, simple CSV/PDF exporting options, and real-time records manipulation.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="glass-panel p-4 h-100" style={{ border: '1px solid var(--glass-border)' }}>
                <h4 className="fw-bold mb-3 d-flex align-items-center gap-2 text-gradient">
                  <GraduationCap size={22} className="text-success" />
                  Educational Integrity
                </h4>
                <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
                  We believe that database record tracking should be highly secure, validated, and interactive. By ensuring Joi backend verification, real-time client verification, and state-synced JWT checks, we maintain database integrity and prevent invalid records submissions.
                </p>
              </div>
            </div>
          </div>

          {/* Values Cards */}
          <h3 className="mb-4 text-center fw-bold text-gradient">Why Choose Us</h3>
          <div className="row g-4 mb-5">
            <div className="col-12 col-md-4">
              <div className="glass-panel p-4 text-center hover-up" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-primary">
                  <Award size={24} />
                </div>
                <h6 className="fw-bold fs-5">Premium Experience</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  Glassmorphism panels, dark/light theme switching, and responsive design systems.
                </p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="glass-panel p-4 text-center hover-up" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-success">
                  <Heart size={24} />
                </div>
                <h6 className="fw-bold fs-5">Intuitive Interface</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  Smooth transitions, live search queries, drop-down course filters, and toast validations.
                </p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="glass-panel p-4 text-center hover-up" style={{ border: '1px solid var(--glass-border)' }}>
                <div className="btn btn-glass p-3 rounded-circle mb-3 d-inline-flex text-info">
                  <GraduationCap size={24} />
                </div>
                <h6 className="fw-bold fs-5">Robust API Endpoints</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>
                  REST controllers handle paginated queries, validation checks, and CSV uploads securely.
                </p>
              </div>
            </div>
          </div>

          {/* Developer Credit Panel */}
          <div className="glass-panel p-4 text-center mt-5 mb-4" style={{ border: '1px solid var(--glass-border)', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%)' }}>
            <h5 className="fw-bold mb-2">System Credentials</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
              Smart Student Portal v1.0.0 was designed and developed with ❤️ by the pair-programming team of <span className="text-gradient fw-semibold">Smart AI</span> and the Portal Administrator.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
