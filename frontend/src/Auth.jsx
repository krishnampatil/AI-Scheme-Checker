import React, { useState } from 'react';
import axios from 'axios';
import { User, ShieldCheck, Mail, Lock, ArrowRight, Globe, Info, Phone, CheckCircle, FileText, Cpu } from 'lucide-react';
import TrendingSchemes from './TrendingSchemes';
import { API_BASE_URL } from './config';

function Auth({ setLoggedUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/schemes/login' : '/api/schemes/register';
    try {
      const res = await axios.post(`${API_BASE_URL}${endpoint}`, { ...form, role });

      if (isLogin) {
        setLoggedUser(res.data);
      } else {
        alert("Registration Successful! Please login now.");
        setIsLogin(true);
      }
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || "Connection failed"));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: "'Inter', sans-serif" }}>

      {/* --- TOP HEADER BAR --- */}
      <div style={{ 
        background: 'linear-gradient(90deg, #1e3a8a 0%, #0d1b2a 100%)', 
        color: '#f8fafc', 
        padding: '10px 60px', 
        fontSize: '11px', 
        fontWeight: '600',
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        letterSpacing: '0.5px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Globe size={13} style={{ color: '#60a5fa' }} />
          <span>OFFICIAL DIGITAL CITIZEN PORTAL | GOVERNMENT OF INDIA</span>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <span style={{ cursor: 'pointer', hover: { textDecoration: 'underline' } }}>English</span> | <span style={{ cursor: 'pointer' }}>हिन्दी</span>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <nav style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.85)', 
        backdropFilter: 'blur(12px)',
        padding: '18px 60px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        position: 'sticky', 
        top: 0, 
        zIndex: 100 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ backgroundColor: '#2563eb', color: 'white', padding: '8px', borderRadius: '10px', display: 'flex', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.2)' }}>
            <ShieldCheck size={22} />
          </div>
          <span style={{ fontSize: '20px', fontWeight: '800', color: '#1e3a8a', letterSpacing: '-0.5px' }}>SmartSubsidy Portal</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', fontSize: '13px', fontWeight: '600', color: '#475569' }}>
          <span style={{ cursor: 'pointer', color: '#2563eb' }}>Home</span>
          <span style={{ cursor: 'pointer' }}>Guidelines</span>
          <span style={{ cursor: 'pointer' }}>Helpdesk</span>
        </div>
      </nav>

      {/* --- MAIN CONTENT SPLIT --- */}
      <div style={{ flex: 1, display: 'flex', maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '60px 20px', alignItems: 'center' }}>

        {/* LEFT SIDE: HERO / HOW IT WORKS */}
        <div style={{ flex: 1, paddingRight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: '800', color: '#2563eb', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px', display: 'block' }}>
            Next-Gen Eligibility Verification
          </span>
          <h1 style={{ fontSize: '46px', fontWeight: '800', color: '#1e3a8a', lineHeight: '1.15', marginBottom: '24px', letterSpacing: '-1.5px' }}>
            Discover Government Schemes <span className="gradient-text">Tailored for You.</span>
          </h1>
          <p style={{ fontSize: '16px', color: '#475569', lineHeight: '1.6', marginBottom: '40px', fontWeight: '500' }}>
            Enter your demographics or upload document credentials. Our context-aware checking engine instantly matches you with subsidies and active grants.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={stepItem}>
              <div style={iconBox}><User size={18} /></div>
              <div>
                <h4 style={stepTitle}>1. Set Up Your Profile</h4>
                <p style={stepDesc}>Register securely to store details like state, age, and occupational status.</p>
              </div>
            </div>
            <div style={stepItem}>
              <div style={iconBox}><FileText size={18} /></div>
              <div>
                <h4 style={stepTitle}>2. Upload verifying Documents</h4>
                <p style={stepDesc}>Upload certificates or identity credentials. Tesseract OCR extracts metadata safely.</p>
              </div>
            </div>
            <div style={stepItem}>
              <div style={iconBox}><Cpu size={18} /></div>
              <div>
                <h4 style={stepTitle}>3. Contextual AI Eligibility Consultation</h4>
                <p style={stepDesc}>Consult our RAG-style AI bot to matching check terms and request detailed advice.</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '48px', display: 'flex', gap: '24px' }}>
            <div style={statCard}>
              <strong style={{ fontSize: '20px', color: '#1e3a8a', fontWeight: '800' }}>100+</strong>
              <div style={{ marginTop: '4px', fontWeight: '600' }}>Active Schemes</div>
            </div>
            <div style={statCard}>
              <strong style={{ fontSize: '20px', color: '#10b981', fontWeight: '800' }}>Real-time</strong>
              <div style={{ marginTop: '4px', fontWeight: '600' }}>AI Evaluation</div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: LOGIN CARD */}
        <div style={{ width: '100%', maxWidth: '440px' }}>
          <div className="glass-card" style={{ width: '100%', borderRadius: '24px', padding: '40px', border: '1px solid rgba(226, 232, 240, 0.8)' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e3a8a', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
                {isLogin ? 'Welcome Back' : 'Create Citizen Account'}
              </h2>
              <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>Enter your details below to proceed</p>
            </div>

            <div style={{ display: 'flex', backgroundColor: 'rgba(0, 0, 0, 0.03)', borderRadius: '12px', padding: '4px', marginBottom: '24px' }}>
              <button 
                onClick={() => setRole('user')} 
                style={{ 
                  ...toggleBtn, 
                  backgroundColor: role === 'user' ? 'white' : 'transparent', 
                  color: role === 'user' ? '#2563eb' : '#64748b',
                  boxShadow: role === 'user' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                <User size={15} /> Citizen
              </button>
              <button 
                onClick={() => setRole('admin')} 
                style={{ 
                  ...toggleBtn, 
                  backgroundColor: role === 'admin' ? 'white' : 'transparent', 
                  color: role === 'admin' ? '#2563eb' : '#64748b',
                  boxShadow: role === 'admin' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                <ShieldCheck size={15} /> Administrator
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {!isLogin && (
                <input 
                  placeholder="Full Name" 
                  style={inputStyle} 
                  onChange={e => setForm({ ...form, name: e.target.value })} 
                  required 
                />
              )}
              <input 
                type="email" 
                placeholder="Email Address" 
                style={inputStyle} 
                onChange={e => setForm({ ...form, email: e.target.value })} 
                required 
              />
              <input 
                type="password" 
                placeholder="Password" 
                style={inputStyle} 
                onChange={e => setForm({ ...form, password: e.target.value })} 
                required 
              />
              
              <button type="submit" className="gradient-btn" style={btnStyle}>
                {isLogin ? 'Sign In' : 'Register Account'} <ArrowRight size={18} />
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '24px' }}>
              <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '500' }}>
                {isLogin ? "First time using the portal?" : "Already registered?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)} 
                  style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: '700', cursor: 'pointer', outline: 'none' }}
                >
                  {isLogin ? 'Register Here' : 'Log In Here'}
                </button>
              </span>
            </div>

          </div>
        </div>
      </div>

      <div className="home-container" style={{ padding: '0 60px 60px 60px' }}>
        <center>
          <TrendingSchemes />
        </center>
      </div>

      {/* --- FOOTER --- */}
      <footer style={{ 
        backgroundColor: '#ffffff', 
        borderTop: '1px solid rgba(226, 232, 240, 0.8)', 
        padding: '30px 60px', 
        textAlign: 'center', 
        fontSize: '12px', 
        color: '#64748b',
        fontWeight: '600'
      }}>
        © 2026 Smart Subsidy AI Portal. Managed by Ministry of Electronics & Information Technology.
      </footer>
    </div>
  );
}

// PREMIUM STYLES DEFINITION
const stepItem = { display: 'flex', gap: '16px', alignItems: 'flex-start' };
const iconBox = { backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#2563eb', padding: '12px', borderRadius: '12px', display: 'flex' };
const stepTitle = { margin: '0 0 4px 0', fontSize: '15px', fontWeight: '700', color: '#1e3a8a' };
const stepDesc = { margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5', fontWeight: '500' };
const statCard = { backgroundColor: '#ffffff', border: '1px solid rgba(226, 232, 240, 0.8)', padding: '16px 28px', borderRadius: '16px', fontSize: '12px', color: '#475569', textAlign: 'center', boxShadow: '0 2px 8px rgba(15, 23, 42, 0.02)', flex: 1 };
const toggleBtn = { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px', transition: 'all 0.2s' };
const inputStyle = { width: '100%', padding: '12px 16px', boxSizing: 'border-box', borderRadius: '12px', border: '1.5px solid #e2e8f0', outline: 'none', backgroundColor: '#ffffff', fontSize: '14px', transition: 'all 0.2s' };
const btnStyle = { color: 'white', padding: '14px', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', marginTop: '10px', fontSize: '14px', width: '100%' };

export default Auth;