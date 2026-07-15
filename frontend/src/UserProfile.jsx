import React, { useState } from 'react';
import axios from 'axios';
import { User as UserIcon, MapPin, Briefcase, Landmark } from 'lucide-react';
import { API_BASE_URL } from './config';

function UserProfile({ user, onUpdate }) {
  const [profile, setProfile] = useState(user.profile || {
    age: '', gender: 'Male', state: '', occupation: '', annualIncome: '', isStudent: false
  });

  const saveProfile = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/api/schemes/update-profile`, {
        email: user.email,
        profileData: profile
      });
      alert("Profile Saved Successfully!");
      onUpdate(res.data.profile);
    } catch (err) { 
      alert("Error saving profile details."); 
    }
  };

  return (
    <div className="glass-card" style={{ padding: '30px', borderRadius: '20px', marginBottom: '30px', width: '100%', maxWidth: '800px', border: '1px solid rgba(226, 232, 240, 0.8)' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1e3a8a', margin: '0 0 5px 0', fontSize: '18px', fontWeight: '700' }}>
        <UserIcon size={20} color="#2563eb" /> 1. Complete Your Citizen Profile
      </h3>
      <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>This allows the portal's checking engine and AI to verify matching schemes for you.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Age</label>
          <input 
            type="number" 
            placeholder="e.g. 25" 
            value={profile.age} 
            onChange={e => setProfile({...profile, age: e.target.value})} 
            className="input-premium"
          />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Gender</label>
          <select 
            value={profile.gender} 
            onChange={e => setProfile({...profile, gender: e.target.value})} 
            className="input-premium"
            style={{ appearance: 'none', background: 'white url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><polyline points=\'6 9 12 15 18 9\'></polyline></svg>") no-repeat right 12px center', backgroundSize: '16px' }}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>State of Residence</label>
          <input 
            placeholder="e.g. Maharashtra" 
            value={profile.state} 
            onChange={e => setProfile({...profile, state: e.target.value})} 
            className="input-premium"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Occupation</label>
          <input 
            placeholder="e.g. Farmer, Student, Business" 
            value={profile.occupation} 
            onChange={e => setProfile({...profile, occupation: e.target.value})} 
            className="input-premium"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Annual Income (₹)</label>
          <input 
            type="number" 
            placeholder="e.g. 150000" 
            value={profile.annualIncome} 
            onChange={e => setProfile({...profile, annualIncome: e.target.value})} 
            className="input-premium"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', height: '100%', paddingTop: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: '#334155', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={profile.isStudent} 
              onChange={e => setProfile({...profile, isStudent: e.target.checked})} 
              style={{ width: '18px', height: '18px', borderRadius: '6px', border: '1.5px solid #cbd5e1', cursor: 'pointer' }}
            /> 
            Are you a student?
          </label>
        </div>
      </div>
      
      <button 
        onClick={saveProfile} 
        className="gradient-btn"
        style={{ 
          marginTop: '24px', 
          color: 'white', 
          padding: '12px 30px', 
          border: 'none', 
          borderRadius: '12px', 
          cursor: 'pointer', 
          fontWeight: '700',
          fontSize: '14px'
        }}
      >
        Save Profile Details
      </button>
    </div>
  );
}

export default UserProfile;