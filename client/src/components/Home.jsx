import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, MessageSquare, BrainCircuit } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'inline-block', padding: '1rem', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', marginBottom: '1.5rem' }}>
            <BrainCircuit size={64} className="text-gradient" />
          </div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>
            Clone Any <span className="text-gradient">Personality</span> With AI
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Upload chat logs, tweets, or emails, and chat with an AI clone that mimics the exact tone, style, and humor of the writer.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button 
            className="btn btn-primary" 
            style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            onClick={() => navigate('/upload')}
          >
            <UploadCloud size={20} /> Upload Personality Data
          </button>
          
          <button 
            className="btn btn-secondary" 
            style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
            onClick={() => {
              // Mock profile for demo mode
              alert('Demo mode: Please upload your own data for now!');
              navigate('/upload');
            }}
          >
            <MessageSquare size={20} /> Example Demo Mode
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ marginTop: '5rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}
        >
          {[
            { title: 'Upload Data', text: '.txt files, chat exports, or pasted text.' },
            { title: 'AI Analysis', text: 'Gemini extracts traits, tone, and humor.' },
            { title: 'Start Chatting', text: 'Talk to the incredibly accurate AI clone.' }
          ].map((step, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.5rem', flex: 1, maxWidth: '250px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-color)', marginBottom: '0.5rem' }}>0{i + 1}</div>
              <h3 style={{ marginBottom: '0.5rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{step.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
