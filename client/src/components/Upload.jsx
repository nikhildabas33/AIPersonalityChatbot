import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import axios from 'axios';

// eslint-disable-next-line react/prop-types
export default function Upload({ onProfileReady }) {
  const [textMode, setTextMode] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
    }
  };

  const processPersonality = async () => {
    if (!textMode && files.length === 0) {
      setError('Please upload at least one file or paste some text.');
      return;
    }
    if (textMode && !textInput.trim()) {
      setError('Please paste some text to analyze.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      if (textMode) {
        formData.append('text', textInput);
      } else {
        files.forEach(file => {
          formData.append('files', file);
        });
      }

      const response = await axios.post('http://localhost:5000/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        onProfileReady(response.data.profile);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to analyze personality. Check your API key and server logs.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ maxWidth: '800px', margin: '0 auto' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Provide Data</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Upload files or paste text to extract personality and tone.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              className={`btn ${!textMode ? 'btn-primary' : 'btn-secondary'}`} 
              style={{ flex: 1 }}
              onClick={() => setTextMode(false)}
            >
              <UploadCloud size={18} /> File Upload
            </button>
            <button 
              className={`btn ${textMode ? 'btn-primary' : 'btn-secondary'}`} 
              style={{ flex: 1 }}
              onClick={() => setTextMode(true)}
            >
              <FileText size={18} /> Paste Text
            </button>
          </div>

          {!textMode ? (
            <div 
              className={`dropzone ${isDragging ? 'active' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileUpload').click()}
            >
              <input 
                type="file" 
                id="fileUpload" 
                multiple 
                accept=".txt,.csv,.log" 
                style={{ display: 'none' }} 
                onChange={handleFileChange}
              />
              <UploadCloud size={48} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
              <h3>Drag & drop files here</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Supports .txt, chat exports, etc.</p>
              
              {files.length > 0 && (
                <div style={{ marginTop: '1.5rem', textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>Selected files:</h4>
                  <ul style={{ listStyle: 'none', color: 'var(--text-secondary)' }}>
                    {files.map((f, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={14} /> {f.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div>
              <textarea 
                className="input-text"
                rows={10}
                placeholder="Paste chat logs, tweets, emails, or any long-form text written by the person..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
          )}

          {error && (
            <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} /> {error}
            </div>
          )}

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem' }}
              onClick={processPersonality}
              disabled={isLoading || (!textMode && files.length === 0) || (textMode && !textInput.trim())}
            >
              {isLoading ? (
                <><Loader2 className="animate-spin" size={20} style={{ animation: 'spin 1.5s linear infinite' }} /> Analyzing Personality Matrix...</>
              ) : (
                <><Sparkles size={20} /> Generate AI Clone</>
              )}
            </button>
            <style>{`
              @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
