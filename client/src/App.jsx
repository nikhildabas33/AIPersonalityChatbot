import { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Brain, Sparkles } from 'lucide-react';
import Home from './components/Home';
import Upload from './components/Upload';
import Chat from './components/Chat';
import './App.css';

function App() {
  const [personalityProfile, setPersonalityProfile] = useState(null);
  const navigate = useNavigate();

  const handleProfileReady = (profile) => {
    setPersonalityProfile(profile);
    navigate('/chat');
  };

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="logo">
            <Brain className="text-gradient" size={28} />
            <span className="text-gradient">AI Persona</span>
          </Link>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {personalityProfile && (
              <button 
                className="btn btn-secondary" 
                onClick={() => navigate('/chat')}
                style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
              >
                <Sparkles size={16} /> Resume Chat
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload onProfileReady={handleProfileReady} />} />
          <Route path="/chat" element={<Chat profile={personalityProfile} />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
