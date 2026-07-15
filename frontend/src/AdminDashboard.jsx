import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, PlusCircle } from 'lucide-react';
import { API_BASE_URL } from './config';

function AdminDashboard() {
  const [schemes, setSchemes] = useState([]);
  // CORRECTED STATE OBJECT
const [scheme, setScheme] = useState({
    title: '', 
    description: '', 
    minAge: '', 
    maxAge: '', 
    gender: 'All', 
    incomeLimit: '', 
    state: '', 
    benefits: '', 
    category: '' // Only one 'category' entry with a comma after it
});

  // Fetch schemes to display for deletion
  const fetchSchemes = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/schemes`);
      setSchemes(res.data);
    } catch (err) {
      console.error("Error fetching schemes", err);
    }
  };

  useEffect(() => { fetchSchemes(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/api/schemes/add`, {
        ...scheme,
        eligibility: {
          minAge: Number(scheme.minAge),
          maxAge: Number(scheme.maxAge),
          gender: scheme.gender,
          incomeLimit: Number(scheme.incomeLimit),
          state: scheme.state
        }
      });
      alert("Scheme Added!");
      setScheme({ title: '', description: '', minAge: '', maxAge: '', gender: 'All', incomeLimit: '', state: '', benefits: '', category: '' });
      fetchSchemes(); // Refresh list
    } catch (err) { alert("Error adding scheme"); }
  };

  const deleteScheme = async (id) => {
    if (window.confirm("Are you sure you want to delete this scheme?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/schemes/${id}`);
        fetchSchemes(); // Refresh list after deletion
      } catch (err) { alert("Error deleting scheme"); }
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
      {/* LEFT: ADD FORM */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><PlusCircle color="#1a73e8"/> Add New Scheme</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
          <input placeholder="Scheme Title" value={scheme.title} onChange={e => setScheme({...scheme, title: e.target.value})} required style={inputStyle}/>
          <textarea placeholder="Description" value={scheme.description} onChange={e => setScheme({...scheme, description: e.target.value})} required style={inputStyle}/>
          <input type="number" placeholder="Income Limit" value={scheme.incomeLimit} onChange={e => setScheme({...scheme, incomeLimit: e.target.value})} style={inputStyle}/>
          <input placeholder="State" value={scheme.state} onChange={e => setScheme({...scheme, state: e.target.value})} style={inputStyle}/>
          <input placeholder="Category (e.g. Farmer, Student, Health)" value={scheme.category} onChange={e => setScheme({...scheme, category: e.target.value})} style={inputStyle}/>
          <button type="submit" style={{ backgroundColor: '#1a73e8', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Save Scheme</button>
        </form>
      </div>

      {/* RIGHT: MANAGE LIST */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3>Manage Existing Schemes</h3>
        <div style={{ marginTop: '15px', maxHeight: '400px', overflowY: 'auto' }}>
          {schemes.map((s) => (
            <div key={s._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee' }}>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{s.title}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>ID: {s._id.substring(0,8)}...</div>
              </div>
              <button onClick={() => deleteScheme(s._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4d' }}>
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' };

export default AdminDashboard;