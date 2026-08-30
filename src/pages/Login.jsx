import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle, Loader } from 'lucide-react';
import axios from 'axios';
import '../styles/Login.css';

// OMNIVISE Logo Component
function OmniviseLogo() {
  return (
    <svg viewBox="0 0 200 200" className="omnivise-logo-svg">
      {/* Background circle */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer circle with gradient */}
      <circle cx="100" cy="100" r="95" fill="url(#logoGradient)" opacity="0.1" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="url(#logoGradient)" strokeWidth="2" />

      {/* Eye symbol (See Everything) */}
      <circle cx="100" cy="85" r="25" fill="none" stroke="#667eea" strokeWidth="2.5" filter="url(#glow)" />
      <circle cx="100" cy="85" r="15" fill="none" stroke="#667eea" strokeWidth="1.5" />
      <circle cx="100" cy="85" r="6" fill="#667eea" />

      {/* Flowing lines (Process Flow) */}
      <path d="M 70 115 Q 100 140 130 115" fill="none" stroke="#764ba2" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M 65 130 Q 100 150 135 130" fill="none" stroke="#667eea" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

      {/* Text */}
      <text x="100" y="180" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#667eea" fontFamily="Arial, sans-serif">
        OMNIVISE
      </text>
    </svg>
  );
}

export function Login() {
  const navigate = useNavigate();
  const { setUser, setLoading, setError, loading, error } = useAuthStore();
  const [employeeCode, setEmployeeCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Load remembered credentials
  useEffect(() => {
    const remembered = localStorage.getItem('omnivise_remember');
    if (remembered) {
      const { code } = JSON.parse(remembered);
      setEmployeeCode(code);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!employeeCode || !password) {
      setError('Please enter employee code and password');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Authorized user check
      const AUTHORIZED_CODE = '51939';
      const AUTHORIZED_NAME = 'IMRAN ALI';

      if (employeeCode !== AUTHORIZED_CODE) {
        setError('Access denied. Only authorized personnel can access OMNIVISE.');
        setLoading(false);
        return;
      }

      const response = await axios.post('http://localhost:5000/api/auth/login', {
        employeeCode,
        password,
      });

      const { token, user, company, factory, permissions } = response.data;

      // Verify user identity
      if (user.employeeName !== AUTHORIZED_NAME || employeeCode !== AUTHORIZED_CODE) {
        setError('Access denied. Only IMRAN ALI (Code: 51939) can access OMNIVISE.');
        setLoading(false);
        return;
      }

      setUser(user, token, company, factory, permissions);

      // Save remember me
      if (rememberMe) {
        localStorage.setItem('omnivise_remember', JSON.stringify({ code: employeeCode }));
      } else {
        localStorage.removeItem('omnivise_remember');
      }

      // Save token for API calls
      localStorage.setItem('omnivise_token', token);

      // Redirect to portal hub
      navigate('/portal-hub');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Animated 3D Background */}
      <div className="login-background">
        {/* Floating 3D Elements - Garment Industry Flow */}
        <div className="background-animation">
          {/* Cotton Field Animation */}
          <div className="floating-element cotton-element">
            <div className="element-content">🌾 Cotton</div>
          </div>

          {/* Factory Reception */}
          <div className="floating-element factory-element">
            <div className="element-content">🏭 Factory</div>
          </div>

          {/* Cutting Process */}
          <div className="floating-element cutting-element">
            <div className="element-content">✂️ Cutting</div>
          </div>

          {/* Production/Sewing */}
          <div className="floating-element production-element">
            <div className="element-content">🧵 Production</div>
          </div>

          {/* Quality Check */}
          <div className="floating-element quality-element">
            <div className="element-content">✓ Quality</div>
          </div>

          {/* Finishing */}
          <div className="floating-element finishing-element">
            <div className="element-content">🎨 Finishing</div>
          </div>

          {/* Packing */}
          <div className="floating-element packing-element">
            <div className="element-content">📦 Packing</div>
          </div>

          {/* Shipping */}
          <div className="floating-element shipping-element">
            <div className="element-content">🚚 Shipping</div>
          </div>

          {/* Garment Worn */}
          <div className="floating-element wear-element">
            <div className="element-content">👕 Wear</div>
          </div>

          {/* Flow Lines */}
          <svg className="flow-paths" viewBox="0 0 1200 800" preserveAspectRatio="none">
            <defs>
              <linearGradient id="flowGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 0.3 }} />
                <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 0.5 }} />
              </linearGradient>
            </defs>
            {/* Flow path connecting all steps */}
            <path d="M 100 400 Q 300 200 500 400 T 900 400 T 1100 500" 
                  stroke="url(#flowGradient1)" 
                  strokeWidth="3" 
                  fill="none" 
                  strokeLinecap="round" 
                  className="flow-line" />
          </svg>

          {/* Gradient Overlays for Depth */}
          <div className="overlay-gradient top"></div>
          <div className="overlay-gradient bottom"></div>
        </div>
      </div>

      {/* Content Container */}
      <motion.div
        className="login-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo Section */}
        <div className="login-logo-section">
          <OmniviseLogo />
          <h1>OMNIVISE</h1>
          <p className="tagline">See Everything</p>
          <p className="tagline">Understand • Follow • Record</p>
          <p className="tagline-sub">Quick Response</p>
        </div>

        {/* Creator Info */}
        <div className="creator-info">
          🚀 Created by <strong>Imran Ali</strong>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="login-form">
          <h2>Digital Factory Portal</h2>

          {/* Error Message */}
          {error && (
            <motion.div
              className="error-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AlertCircle size={20} />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Employee Code Input */}
          <div className="form-group">
            <label htmlFor="employeeCode">Employee Code</label>
            <input
              id="employeeCode"
              type="text"
              placeholder="Enter your employee code"
              value={employeeCode}
              onChange={(e) => setEmployeeCode(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Employee Code
            </label>
            <a href="#forgot" className="forgot-password">
              Forgot Code?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader size={18} className="spinner" />
                Logging in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="demo-credentials">
          <p><strong>📋 Demo Login Credentials (Owner/Admin):</strong></p>
          <div className="credentials-list">
            <div className="credential">
              <span className="role">Software Owner:</span>
              <span className="code">00001</span>
              <span className="password">123456</span>
            </div>
            <div className="credential">
              <span className="role">Factory Admin:</span>
              <span className="code">00002</span>
              <span className="password">123456</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>© 2026 OMNIVISE - Professional Garment Industry Solution</p>
          <div className="footer-links">
            <a href="#help">Help</a>
            <span>•</span>
            <a href="#support">Support</a>
            <span>•</span>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
