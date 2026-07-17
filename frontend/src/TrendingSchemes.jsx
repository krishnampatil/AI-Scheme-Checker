import React, { useState } from 'react';
import { Flame, ArrowRight, X, CheckCircle, FileText, UserCheck, HelpCircle, Sparkles } from 'lucide-react';

const trendingData = [
  { 
    id: 1, 
    title: "PM-Kisan Nidhi", 
    desc: "₹6,000 annual income support for farmers.", 
    cat: "Farmer",
    details: "This central sector scheme provides income support to all landholding farmers' families in the country to supplement their financial needs.",
    benefits: "Direct benefit transfer of ₹6,000 per year in three equal installments.",
    eligibility: "All small and marginal farmer families who have cultivable land in their names.",
    process: "Register on the PM-Kisan portal or through local CSC centers.",
    documents: "Aadhaar Card, Land Ownership Papers, Bank Account Details."
  },
  { 
    id: 2, 
    title: "Startup India Seed Fund", 
    desc: "Up to ₹20 Lakhs for early-stage startups.", 
    cat: "Business",
    details: "Provides financial assistance to startups for proof of concept, prototype development, product trials, and market entry.",
    benefits: "Grants up to ₹20 Lakhs for prototype; up to ₹50 Lakhs for commercialization.",
    eligibility: "Startups recognized by DPIIT, incorporated not more than 2 years ago.",
    process: "Apply online through the Startup India portal by selecting preferred incubators.",
    documents: "DPIIT Recognition Certificate, Pitch Deck, Proof of Concept."
  },
  { 
    id: 3, 
    title: "Post-Matric Scholarship", 
    desc: "Financial aid for higher education students.", 
    cat: "Student",
    details: "Provides financial assistance to students belonging to economically weaker sections to pursue higher education.",
    benefits: "Covers tuition fees, maintenance allowance, and other academic expenses.",
    eligibility: "Students with family income below ₹2.5 Lakhs per annum; pursuing Post-Matric courses.",
    process: "Apply via National Scholarship Portal (NSP).",
    documents: "Income Certificate, Caste Certificate, Previous Marksheets, Fee Receipt."
  }
];

function TrendingSchemes() {
  const [selectedScheme, setSelectedScheme] = useState(null);

  return (
    <div style={{ marginTop: '50px', marginBottom: '80px', width: '100%', maxWidth: '1100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Flame color="#ff4d4d" fill="#ff4d4d" size={24} />
        <h3 style={{ margin: 0, fontSize: '22px', color: '#1e3a8a', fontWeight: '800' }}>Trending Schemes</h3>
      </div>

      {/* Grid of Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {trendingData.map((scheme) => (
          <div 
            key={scheme.id} 
            onClick={() => setSelectedScheme(scheme)} 
            style={{ 
              backgroundColor: 'white', padding: '24px', borderRadius: '15px', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid rgba(226, 232, 240, 0.8)',
              transition: 'all 0.2s', cursor: 'pointer', textAlign: 'left'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(15, 23, 42, 0.06)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.03)';
            }}
          >
            <span style={{ fontSize: '10px', backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#2563eb', padding: '4px 10px', borderRadius: '10px', fontWeight: '800', textTransform: 'uppercase' }}>
              {scheme.cat}
            </span>
            <h4 style={{ margin: '12px 0 8px 0', color: '#1e3a8a', fontWeight: '700' }}>{scheme.title}</h4>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.4', margin: 0 }}>{scheme.desc}</p>
            <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#2563eb', fontWeight: '700' }}>
              View Details <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>

      {/* 🎯 SECTOR SHOWCASE SHOWCASE SECTIONS */}
      <div style={{ marginTop: '60px', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
          <Sparkles color="#2563eb" fill="#2563eb" size={22} />
          <h3 style={{ margin: 0, fontSize: '22px', color: '#1e3a8a', fontWeight: '800' }}>National Focus Sectors</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          
          {/* Agriculture Showcase */}
          <div className="glass-card" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(226, 232, 240, 0.8)', backgroundColor: '#fff', transition: 'all 0.25s' }}
               onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
               onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <img src="/banner_agriculture.png" alt="Indian Agriculture Support" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1e3a8a', fontWeight: '700', fontSize: '16px' }}>Agricultural Subsidies</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>Empowering farmers with smart agricultural subsidies, land utility funds, and machinery financial assistance.</p>
            </div>
          </div>

          {/* Education Showcase */}
          <div className="glass-card" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(226, 232, 240, 0.8)', backgroundColor: '#fff', transition: 'all 0.25s' }}
               onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
               onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <img src="/banner_education.png" alt="Education Scholarships" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1e3a8a', fontWeight: '700', fontSize: '16px' }}>Educational Scholarships</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>Guiding students to national merit scholarship programs, fee waivers, and digital education grants.</p>
            </div>
          </div>

          {/* Startup Showcase */}
          <div className="glass-card" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(226, 232, 240, 0.8)', backgroundColor: '#fff', transition: 'all 0.25s' }}
               onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
               onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <img src="/banner_startup.png" alt="Startup India Innovation" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1e3a8a', fontWeight: '700', fontSize: '16px' }}>Startup India Seed Funding</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>Connecting new ventures to early-stage capital funding, DPIIT certifications, and incubation benefits.</p>
            </div>
          </div>

        </div>
      </div>

      {/* 🎯 DETAIL MODAL */}
      {selectedScheme && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center',
          alignItems: 'center', zIndex: 2000, padding: '20px'
        }}>
          <div className="glass-card" style={{
            backgroundColor: 'white', width: '100%', maxWidth: '700px',
            borderRadius: '20px', padding: '30px', position: 'relative',
            maxHeight: '90vh', overflowY: 'auto', border: '1px solid rgba(226, 232, 240, 0.8)'
          }}>
            <button 
              onClick={() => setSelectedScheme(null)}
              style={{ position: 'absolute', right: '20px', top: '20px', border: 'none', background: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '12px', backgroundColor: 'rgba(37, 99, 235, 0.08)', color: '#2563eb', padding: '5px 15px', borderRadius: '10px', fontWeight: '700' }}>
              {selectedScheme.cat}
            </span>
            <h2 style={{ color: '#1e3a8a', marginTop: '15px', fontSize: '26px', fontWeight: '800' }}>{selectedScheme.title}</h2>
            <p style={{ color: '#475569', fontSize: '15px', lineHeight: '1.6', marginBottom: '25px', fontWeight: '500' }}>{selectedScheme.details}</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e3a8a', fontWeight: '700', margin: '0 0 6px 0' }}><CheckCircle size={18} color="#10b981" /> Benefits</h5>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{selectedScheme.benefits}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e3a8a', fontWeight: '700', margin: '0 0 6px 0' }}><UserCheck size={18} color="#2563eb" /> Eligibility</h5>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{selectedScheme.eligibility}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e3a8a', fontWeight: '700', margin: '0 0 6px 0' }}><HelpCircle size={18} color="#f59e0b" /> Process</h5>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{selectedScheme.process}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e3a8a', fontWeight: '700', margin: '0 0 6px 0' }}><FileText size={18} color="#ef4444" /> Documents</h5>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: '1.5' }}>{selectedScheme.documents}</p>
              </div>
            </div>

            <button 
              onClick={() => setSelectedScheme(null)}
              className="gradient-btn"
              style={{ width: '100%', marginTop: '30px', padding: '12px', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '14px' }}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrendingSchemes;