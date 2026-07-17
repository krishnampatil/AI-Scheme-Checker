import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, Bot, User, Settings, MessageSquare, LogOut, Download, ShieldCheck, Sparkles } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import SchemeList from './SchemeList';
import Auth from './Auth';
import UserProfile from './UserProfile';
import DocumentUploader from './DocumentUploader';
import { API_BASE_URL } from './config';

// --- CUSTOM INLINE MARKDOWN PARSER FOR GEMINI RESPONSES ---
function parseInlineMarkdown(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} style={{ fontWeight: '700', color: '#1e3a8a' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function MarkdownText({ text }) {
  if (!text) return null;
  const lines = text.split('\n');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', lineHeight: '1.6', color: '#334155' }}>
      {lines.map((line, i) => {
        const cleanLine = line.trim();
        if (!cleanLine) return <div key={i} style={{ height: '6px' }} />;
        
        // Headers
        if (cleanLine.startsWith('###')) {
          return <h4 key={i} style={{ margin: '8px 0 2px 0', fontWeight: '700', fontSize: '15px', color: '#2563eb' }}>{parseInlineMarkdown(cleanLine.replace(/^###\s*/, ''))}</h4>;
        }
        if (cleanLine.startsWith('##')) {
          return <h3 key={i} style={{ margin: '12px 0 4px 0', fontWeight: '700', fontSize: '17px', color: '#1e3a8a' }}>{parseInlineMarkdown(cleanLine.replace(/^##\s*/, ''))}</h3>;
        }
        if (cleanLine.startsWith('#')) {
          return <h2 key={i} style={{ margin: '14px 0 6px 0', fontWeight: '800', fontSize: '19px', color: '#1e3a8a' }}>{parseInlineMarkdown(cleanLine.replace(/^#\s*/, ''))}</h2>;
        }
        
        // Unordered lists
        if (cleanLine.startsWith('-') || cleanLine.startsWith('*')) {
          return (
            <div key={i} style={{ display: 'flex', gap: '8px', paddingLeft: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: '#2563eb', fontWeight: 'bold' }}>•</span>
              <span style={{ flex: 1 }}>{parseInlineMarkdown(cleanLine.substring(1).trim())}</span>
            </div>
          );
        }
        
        // Ordered lists
        const numListMatch = cleanLine.match(/^(\d+)\.\s*(.*)/);
        if (numListMatch) {
          return (
            <div key={i} style={{ display: 'flex', gap: '8px', paddingLeft: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: '#2563eb', fontWeight: '700' }}>{numListMatch[1]}.</span>
              <span style={{ flex: 1 }}>{parseInlineMarkdown(numListMatch[2])}</span>
            </div>
          );
        }
        
        return <p key={i} style={{ margin: 0 }}>{parseInlineMarkdown(cleanLine)}</p>;
      })}
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ 
      backgroundColor: '#ffffff', 
      borderTop: '1.5px solid rgba(226, 232, 240, 0.8)', 
      padding: '40px 60px', 
      fontSize: '13px', 
      color: '#475569',
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap', 
        gap: '40px',
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto'
      }}>
        <div style={{ flex: '1 1 300px', textAlign: 'left' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#1e3a8a', fontWeight: '800', fontSize: '15px' }}>Smart Subsidy Portal</h4>
          <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
            An advanced AI-enabled digital services check portal designed to help citizens matching and verifying active national government subsidies and scholarships.
          </p>
        </div>
        
        <div style={{ flex: '1 1 200px', textAlign: 'left' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#1e3a8a', fontWeight: '800', fontSize: '14px' }}>Useful Government Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                National Portal of India
              </a>
            </li>
            <li>
              <a href="https://www.mygov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                MyGov Citizen Engagement
              </a>
            </li>
            <li>
              <a href="https://dbtbharat.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                DBT Bharat Portal
              </a>
            </li>
          </ul>
        </div>

        <div style={{ flex: '1 1 200px', textAlign: 'left' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#1e3a8a', fontWeight: '800', fontSize: '14px' }}>Scholarships & Agriculture</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                National Scholarship Portal
              </a>
            </li>
            <li>
              <a href="https://www.startupindia.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                Startup India Hub
              </a>
            </li>
            <li>
              <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
                PM-Kisan Nidhi Portal
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div style={{ 
        borderTop: '1px solid rgba(226, 232, 240, 0.6)', 
        paddingTop: '20px', 
        textAlign: 'center', 
        fontSize: '12px', 
        color: '#64748b',
        fontWeight: '600',
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto'
      }}>
        © 2026 Smart Subsidy AI Portal. Managed by Ministry of Electronics & Information Technology, Government of India.
      </div>
    </footer>
  );
}

function App() {
  // --- PERSISTENCE: Lazy state loader from LocalStorage ---
  const [loggedUser, setLoggedUser] = useState(() => {
    const saved = localStorage.getItem('loggedUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [view, setView] = useState('user');
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hello! I am your SmartSubsidy AI Assistant. Complete your profile details above and ask me anything about your eligibility!' }
  ]);

  const [isTyping, setIsTyping] = useState(false);
  
  // Ref for chat auto-scrolling
  const chatEndRef = useRef(null);

  // Sync state changes with localStorage
  useEffect(() => {
    if (loggedUser) {
      localStorage.setItem('loggedUser', JSON.stringify(loggedUser));
    } else {
      localStorage.removeItem('loggedUser');
    }
  }, [loggedUser]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // --- Download Logic ---
  const downloadReport = () => {
    const reportWindow = window.open('', '_blank');
    const chatContent = messages.map(msg =>
      `<div style="margin-bottom: 15px; padding: 14px; background: ${msg.role === 'user' ? '#f8fafc' : '#fff'}; border: 1.5px solid #e2e8f0; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.01)">
        <strong style="color: ${msg.role === 'user' ? '#2563eb' : '#059669'}; font-size: 14px;">${msg.role === 'user' ? 'Citizen' : 'AI Advisor'}:</strong>
        <div style="margin-top: 6px; font-size: 13px; line-height: 1.6; color: #334155">${msg.content}</div>
      </div>`
    ).join('');

    reportWindow.document.write(`
      <html>
        <head>
          <title>Eligibility Report - ${loggedUser.name}</title>
          <style>
            body { font-family: 'Segoe UI', system-ui, Arial, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; background-color: #fafafa; }
            .container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
            .header { border-bottom: 3px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: flex-end; }
            .profile-box { background: #f8fafc; padding: 24px; border-radius: 14px; margin-bottom: 30px; border: 1.5px solid #e2e8f0; }
            h1 { color: #1e3a8a; margin: 0; font-size: 28px; }
            h3 { color: #1e3a8a; border-left: 4px solid #2563eb; padding-left: 12px; font-size: 18px; margin-top: 30px; }
            .footer { margin-top: 50px; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div>
                <h1>Smart Subsidy Portal</h1>
                <p style="margin: 5px 0 0 0; color: #475569;">Official AI-Driven Eligibility Report</p>
              </div>
              <p style="font-size: 14px; color: #64748b;">Date: ${new Date().toLocaleDateString()}</p>
            </div>
            <div class="profile-box">
              <h3 style="margin-top: 0; margin-bottom: 15px; border-left: none; padding-left: 0;">Verified Citizen Profile</h3>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; font-size: 14px;">
                <div><strong>Name:</strong> ${loggedUser.name}</div>
                <div><strong>State:</strong> ${loggedUser.profile?.state || 'Not Specified'}</div>
                <div><strong>Occupation:</strong> ${loggedUser.profile?.occupation || 'Not Specified'}</div>
                <div><strong>Annual Income:</strong> ₹${loggedUser.profile?.annualIncome || '0'}</div>
                <div><strong>Gender:</strong> ${loggedUser.profile?.gender || 'Not Specified'}</div>
                <div><strong>Student:</strong> ${loggedUser.profile?.isStudent ? 'Yes' : 'No'}</div>
              </div>
            </div>
            <h3>AI Consultation History</h3>
            ${chatContent}
            <div class="footer">
              This document is an AI-generated eligibility summary. Please verify original scheme documents at respective government departments.
            </div>
          </div>
        </body>
      </html>
    `);

    reportWindow.document.close();
    setTimeout(() => { reportWindow.print(); }, 500);
  };

  const getAIResponse = async (query, currentMessages) => {
    setIsTyping(true);
    try {
      // --- CONTEXT: Sending query + profile + name dynamically ---
      const res = await axios.post(`${API_BASE_URL}/api/schemes/ask-ai`, { 
        userQuery: query,
        userProfile: loggedUser?.profile,
        userName: loggedUser?.name
      });
      setMessages([...currentMessages, { role: 'bot', content: res.data.aiResponse }]);
    } catch (err) {
      setMessages([...currentMessages, { role: 'bot', content: "Error connecting to AI server." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    const currentInput = input;
    setInput("");
    await getAIResponse(currentInput, newMessages);
  };

  const handleOCRExtraction = async (extractedText) => {
    const userMessage = `I have uploaded a document. Here is the extracted text: ${extractedText}. Tell me which schemes I am eligible for and match my profile.`;
    const newMessages = [...messages, { role: 'user', content: "📄 Document Uploaded (Analyzing text...)" }];
    setMessages(newMessages);
    await getAIResponse(userMessage, newMessages);
  };

  const handleLogout = () => {
    setLoggedUser(null);
  };

  if (!loggedUser) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Auth setLoggedUser={setLoggedUser} />
      <Footer />
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* --- MODERN GLASSMORPHIC NAVIGATION --- */}
      <nav style={{ 
        backdropFilter: 'blur(16px)', 
        WebkitBackdropFilter: 'blur(16px)',
        backgroundColor: 'rgba(255, 255, 255, 0.85)', 
        padding: '16px 60px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)', 
        position: 'sticky', 
        top: 0, 
        zIndex: 1000 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ backgroundColor: '#2563eb', color: 'white', padding: '8px', borderRadius: '10px', display: 'flex' }}><ShieldCheck size={22} /></div>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '800', letterSpacing: '-0.5px', color: '#1e3a8a' }}>Smart Subsidy</h2>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            onClick={() => setView('user')} 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: view === 'user' ? '#2563eb' : '#64748b', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              fontWeight: '600',
              fontSize: '14px',
              padding: '6px 12px',
              borderRadius: '8px',
              backgroundColor: view === 'user' ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
              transition: 'all 0.2s'
            }}
          >
            <MessageSquare size={16} /> Dashboard
          </button>

          {loggedUser.role === 'admin' && (
            <button 
              onClick={() => setView('admin')} 
              style={{ 
                background: 'none', 
                border: 'none', 
                color: view === 'admin' ? '#2563eb' : '#64748b', 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '6px',
                fontWeight: '600',
                fontSize: '14px',
                padding: '6px 12px',
                borderRadius: '8px',
                backgroundColor: view === 'admin' ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              <Settings size={16} /> Admin panel
            </button>
          )}

          <button 
            onClick={handleLogout} 
            style={{ 
              backgroundColor: '#ef4444', 
              color: 'white', 
              border: 'none', 
              padding: '8px 18px', 
              borderRadius: '10px', 
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 10px rgba(239, 68, 68, 0.15)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#dc2626'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ef4444'}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </nav>

      {/* --- CONTENT CONTAINER --- */}
      <div style={{ padding: '40px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
        {view === 'user' ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h1 className="gradient-text" style={{ fontSize: '36px', fontWeight: '800', margin: '0 0 10px 0', letterSpacing: '-0.75px' }}>Welcome, {loggedUser.name}</h1>
              <p style={{ color: '#64748b', fontSize: '16px', fontWeight: '500' }}>Manage profiles, verify documents, and explore eligible schemes with AI.</p>
            </div>

            {/* Profile Summary Card */}
            {loggedUser.profile && (
              <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', width: '100%', maxWidth: '800px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <span style={{ fontSize: '18px' }}>📍</span>
                  <h3 style={{ margin: 0, color: '#1e3a8a', fontWeight: '700', fontSize: '16px' }}>Your Saved Profile Summary</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '15px', fontSize: '14px' }}>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Age</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{loggedUser.profile.age || 'Not set'}</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Gender</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{loggedUser.profile.gender}</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>State</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{loggedUser.profile.state || 'Not set'}</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Occupation</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{loggedUser.profile.occupation || 'Not set'}</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Annual Income</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>₹{loggedUser.profile.annualIncome ? Number(loggedUser.profile.annualIncome).toLocaleString() : '0'}</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Student</div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{loggedUser.profile.isStudent ? 'Yes' : 'No'}</div>
                  </div>
                </div>
              </div>
            )}

            <UserProfile user={loggedUser} onUpdate={(newProfile) => setLoggedUser({ ...loggedUser, profile: newProfile })} />
            <DocumentUploader onTextExtracted={handleOCRExtraction} />
            <SchemeList userProfile={loggedUser.profile} />

            {/* --- UPGRADED CHAT ASSISTANT PANEL --- */}
            <div className="glass-card" style={{ 
              width: '100%', 
              maxWidth: '800px', 
              borderRadius: '20px', 
              height: '600px', 
              display: 'flex', 
              flexDirection: 'column', 
              marginTop: '40px',
              overflow: 'hidden',
              border: '1px solid rgba(226, 232, 240, 0.8)'
            }}>

              {/* Chat Header */}
              <div style={{ 
                padding: '20px 24px', 
                borderBottom: '1px solid rgba(226, 232, 240, 0.8)', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                backgroundColor: 'rgba(255,255,255,0.4)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ backgroundColor: '#2563eb', padding: '6px', borderRadius: '8px', color: 'white', display: 'flex' }}><Sparkles size={16} /></div>
                  <span style={{ fontWeight: '700', color: '#1e3a8a', fontSize: '16px' }}>SmartSubsidy AI Advisor</span>
                </div>
                <button
                  onClick={downloadReport}
                  style={{ 
                    backgroundColor: '#10b981', 
                    color: 'white', 
                    border: 'none', 
                    padding: '8px 16px', 
                    borderRadius: '10px', 
                    cursor: 'pointer', 
                    fontSize: '13px', 
                    fontWeight: '700', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px',
                    boxShadow: '0 4px 10px rgba(16, 185, 129, 0.15)',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#059669'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
                >
                  <Download size={14} /> Download Report
                </button>
              </div>

              {/* Message Board */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {messages.map((msg, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                    <div style={{ 
                      backgroundColor: msg.role === 'user' ? '#2563eb' : '#ffffff', 
                      color: msg.role === 'user' ? 'white' : '#1e293b', 
                      padding: '14px 18px', 
                      borderRadius: msg.role === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px', 
                      maxWidth: '75%',
                      boxShadow: msg.role === 'user' ? '0 4px 12px rgba(37, 99, 235, 0.15)' : '0 2px 8px rgba(15, 23, 42, 0.03)',
                      border: msg.role === 'user' ? 'none' : '1px solid rgba(226, 232, 240, 0.8)'
                    }}>
                      {msg.role === 'user' ? (
                        <span style={{ fontSize: '14px', lineHeight: '1.5' }}>{msg.content}</span>
                      ) : (
                        <MarkdownText text={msg.content} />
                      )}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div style={{ 
                      backgroundColor: '#ffffff', 
                      padding: '14px 18px', 
                      borderRadius: '18px 18px 18px 2px', 
                      display: 'flex', 
                      gap: '8px', 
                      alignItems: 'center',
                      boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)',
                      border: '1px solid rgba(226, 232, 240, 0.8)'
                    }}>
                      <div className="dot-pulse"></div>
                      <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>AI is checking eligibility...</span>
                    </div>
                  </div>
                )}
                {/* Anchor for auto-scrolling */}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Area */}
              <div style={{ 
                padding: '20px 24px', 
                borderTop: '1px solid rgba(226, 232, 240, 0.8)', 
                display: 'flex', 
                gap: '12px',
                backgroundColor: 'rgba(255,255,255,0.4)'
              }}>
                <input
                  style={{ 
                    flex: 1, 
                    padding: '12px 18px', 
                    borderRadius: '12px', 
                    border: '1.5px solid #e2e8f0',
                    outline: 'none',
                    fontSize: '14px',
                    backgroundColor: '#ffffff',
                    transition: 'border 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask AI about eligibility matching..."
                />
                <button 
                  onClick={sendMessage} 
                  style={{ 
                    backgroundColor: '#2563eb', 
                    color: 'white', 
                    border: 'none', 
                    padding: '12px 24px', 
                    borderRadius: '12px', 
                    cursor: 'pointer',
                    fontWeight: '700',
                    fontSize: '14px',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.15)',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
                >
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          <AdminDashboard />
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;