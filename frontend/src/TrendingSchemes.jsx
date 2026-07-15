import React, { useState } from 'react';
import { Flame, ArrowRight, X, CheckCircle, FileText, UserCheck, HelpCircle } from 'lucide-react';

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
        <h3 style={{ margin: 0, fontSize: '22px', color: '#333' }}>Trending Schemes</h3>
      </div>

      {/* Grid of Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {trendingData.map((scheme) => (
          <div 
            key={scheme.id} 
            onClick={() => setSelectedScheme(scheme)} // 🎯 Set selected scheme on click
            style={{ 
              backgroundColor: 'white', padding: '20px', borderRadius: '15px', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)', border: '1px solid #eee',
              transition: 'transform 0.2s', cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <span style={{ fontSize: '10px', backgroundColor: '#eef2ff', color: '#1a73e8', padding: '4px 10px', borderRadius: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>
              {scheme.cat}
            </span>
            <h4 style={{ margin: '10px 0', color: '#1a73e8' }}>{scheme.title}</h4>
            <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.4' }}>{scheme.desc}</p>
            <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#1a73e8', fontWeight: 'bold' }}>
              View Details <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>

      {/* 🎯 DETAIL MODAL */}
      {selectedScheme && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center',
          alignItems: 'center', zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white', width: '100%', maxWidth: '700px',
            borderRadius: '20px', padding: '30px', position: 'relative',
            maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            <button 
              onClick={() => setSelectedScheme(null)}
              style={{ position: 'absolute', right: '20px', top: '20px', border: 'none', background: 'none', cursor: 'pointer', color: '#666' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '12px', backgroundColor: '#eef2ff', color: '#1a73e8', padding: '5px 15px', borderRadius: '10px', fontWeight: 'bold' }}>
              {selectedScheme.cat}
            </span>
            <h2 style={{ color: '#1a73e8', marginTop: '15px', fontSize: '28px' }}>{selectedScheme.title}</h2>
            <p style={{ color: '#555', fontSize: '16px', lineHeight: '1.6', marginBottom: '25px' }}>{selectedScheme.details}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333' }}><CheckCircle size={18} color="green" /> Benefits</h5>
                <p style={{ fontSize: '14px', color: '#666' }}>{selectedScheme.benefits}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333' }}><UserCheck size={18} color="#1a73e8" /> Eligibility</h5>
                <p style={{ fontSize: '14px', color: '#666' }}>{selectedScheme.eligibility}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333' }}><HelpCircle size={18} color="orange" /> Process</h5>
                <p style={{ fontSize: '14px', color: '#666' }}>{selectedScheme.process}</p>
              </div>
              <div>
                <h5 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333' }}><FileText size={18} color="red" /> Documents</h5>
                <p style={{ fontSize: '14px', color: '#666' }}>{selectedScheme.documents}</p>
              </div>
            </div>

            <button 
              onClick={() => setSelectedScheme(null)}
              style={{ width: '100%', marginTop: '30px', padding: '12px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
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