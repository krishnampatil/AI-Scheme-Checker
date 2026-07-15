import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileSearch, CheckCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import { API_BASE_URL } from './config';

function DocumentUploader({ onTextExtracted }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    
    const formData = new FormData();
    formData.append('document', file);

    setLoading(true);
    setStatus('Reading document with OCR...');
    setPreviewText('');

    try {
      const res = await axios.post(`${API_BASE_URL}/api/schemes/upload-doc`, formData, {

        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const text = res.data.extractedText;
      setPreviewText(text);
      setStatus('Success! Text extracted.');
      onTextExtracted(text); // Sends to AI in App.jsx
    } catch (err) {
      console.error(err);
      setStatus('Error reading file. Please use a clear image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', maxWidth: '800px', marginTop: '20px' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1a73e8' }}>
        <FileSearch size={22}/> 2. Smart Document Verification
      </h3>
      
      <div style={{ border: '2px dashed #cbd5e1', padding: '30px', textAlign: 'center', borderRadius: '12px', marginTop: '20px', backgroundColor: '#f8fafc' }}>
        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
          style={{ marginBottom: '15px' }}
          accept="image/*"
        />
        <br />
        <button 
          onClick={handleUpload} 
          disabled={loading}
          style={{ backgroundColor: '#1a73e8', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto' }}
        >
          {loading ? <Loader2 className="animate-spin" /> : <Upload size={18} />}
          {loading ? 'Processing...' : 'Upload & Verify'}
        </button>
      </div>
      
      {status && (
        <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '13px', color: status.includes('Error') ? '#ef4444' : '#10b981', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <CheckCircle size={14}/> {status}
          </div>
          
          {previewText && (
            <button 
              onClick={() => setShowPreview(!showPreview)}
              style={{ background: 'none', border: 'none', color: '#1a73e8', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}
            >
              {showPreview ? <EyeOff size={14}/> : <Eye size={14}/>}
              {showPreview ? 'Hide Raw Text' : 'View Extracted Text'}
            </button>
          )}
        </div>
      )}

      {showPreview && (
        <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#333', color: '#0f0', borderRadius: '8px', fontSize: '12px', fontFamily: 'monospace', maxHeight: '150px', overflowY: 'auto' }}>
          <strong>[OCR RAW DATA]:</strong><br/>
          {previewText || "No text found."}
        </div>
      )}
    </div>
  );
}

export default DocumentUploader;