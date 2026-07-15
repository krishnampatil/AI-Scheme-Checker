import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, CheckCircle, AlertCircle, Search, Sparkles } from 'lucide-react';
import { API_BASE_URL } from './config';

function SchemeList({ userProfile }) {
  const [schemes, setSchemes] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Farmer', 'Student', 'Health', 'Business', 'Women'];

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/schemes`);
        setSchemes(res.data);
      } catch (err) {
        console.error("Error fetching schemes", err);
      }
    };
    fetchSchemes();
  }, []);

  const getEligibilityStatus = (scheme) => {
    if (!userProfile || !userProfile.state || !userProfile.annualIncome) {
      return { eligible: false, score: 0, status: "Complete profile to check" };
    }

    let isEligible = true;
    let matchScore = 0;

    // State Match
    if (scheme.eligibility.state !== 'All' && scheme.eligibility.state.toLowerCase() !== userProfile.state?.toLowerCase()) {
      isEligible = false;
    } else { 
      matchScore += 1; 
    }

    // Income Match
    if (scheme.eligibility.incomeLimit < userProfile.annualIncome) {
      isEligible = false;
    } else { 
      matchScore += 1; 
    }

    return { eligible: isEligible, score: matchScore, status: isEligible ? "Matches Profile" : "Profile Mismatch" };
  };

  // --- FILTERING LOGIC ---
  const filteredSchemes = schemes.filter(scheme => {
    const matchesCategory = activeCategory === 'All' || scheme.category?.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedSchemes = [...filteredSchemes].sort((a, b) => {
    return getEligibilityStatus(b).score - getEligibilityStatus(a).score;
  });

  return (
    <div style={{ width: '100%', maxWidth: '1000px', marginTop: '40px', marginBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0, color: '#1e3a8a', fontWeight: '800', fontSize: '22px', letterSpacing: '-0.5px' }}>
          <Star color="#fbbc05" fill="#fbbc05" size={24}/> 3. Recommended Subsidies & Schemes
        </h2>
        
        {/* SEARCH BAR */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search size={18} style={{ position: 'absolute', left: '14px', color: '#64748b' }} />
          <input 
            type="text" 
            placeholder="Search schemes or categories..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-premium"
            style={{ padding: '10px 16px 10px 42px', width: '280px', borderRadius: '12px', border: '1.5px solid #cbd5e1' }}
          />
        </div>
      </div>

      {/* CATEGORY FILTER BUTTONS */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '24px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 22px',
              borderRadius: '20px',
              cursor: 'pointer',
              backgroundColor: activeCategory === cat ? '#2563eb' : 'rgba(255, 255, 255, 0.8)',
              color: activeCategory === cat ? 'white' : '#475569',
              fontWeight: '700',
              fontSize: '13px',
              transition: 'all 0.2s',
              boxShadow: activeCategory === cat ? '0 4px 10px rgba(37, 99, 235, 0.2)' : '0 2px 4px rgba(15, 23, 42, 0.03)',
              border: activeCategory === cat ? '1px solid transparent' : '1px solid rgba(226, 232, 240, 0.8)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* GRID LAYOUT FOR CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '30px' }}>
        {sortedSchemes.length > 0 ? sortedSchemes.map((scheme) => {
          const { eligible, status } = getEligibilityStatus(scheme);
          return (
            <div 
              key={scheme._id} 
              className="glass-card"
              style={{ 
                padding: '24px', 
                borderRadius: '16px', 
                borderLeft: eligible ? '6px solid #10b981' : '6px solid #94a3b8',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '240px',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <span style={{ fontSize: '11px', backgroundColor: 'rgba(37, 99, 235, 0.08)', padding: '4px 10px', borderRadius: '20px', color: '#2563eb', fontWeight: '700', textTransform: 'uppercase' }}>
                    {scheme.category || 'General'}
                  </span>
                  {eligible ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', fontSize: '12px', fontWeight: '700' }}>
                      <CheckCircle size={16} /> Eligible
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontSize: '12px', fontWeight: '600' }}>
                      <AlertCircle size={16} /> Check Profile
                    </div>
                  )}
                </div>
                
                <h3 style={{ margin: '0 0 8px 0', color: '#1e3a8a', fontSize: '17px', fontWeight: '800', lineHeight: '1.3' }}>
                  {scheme.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5', margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {scheme.description}
                </p>
              </div>

              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(226, 232, 240, 0.5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>
                  <div><strong>📍 State:</strong> {scheme.eligibility.state}</div>
                  <div><strong>💰 Limit:</strong> ₹{scheme.eligibility.incomeLimit ? Number(scheme.eligibility.incomeLimit).toLocaleString() : 'All'}</div>
                </div>
                
                <div style={{ 
                  color: eligible ? '#10b981' : '#f59e0b', 
                  fontWeight: '700', 
                  fontSize: '12px' 
                }}>
                  {status}
                </div>
              </div>
            </div>
          );
        }) : (
          <p style={{ color: '#64748b', textAlign: 'center', gridColumn: '1/-1', padding: '40px', fontSize: '14px', fontWeight: '500' }}>
            No schemes found matching this category or keyword.
          </p>
        )}
      </div>
    </div>
  );
}

export default SchemeList;