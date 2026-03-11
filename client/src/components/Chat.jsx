import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, User, Bot, AlertTriangle, Info } from 'lucide-react';
import axios from 'axios';

// eslint-disable-next-line react/prop-types
export default function Chat({ profile }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!profile) {
      navigate('/upload');
    } else if (messages.length === 0) {
      // initial greeting
      setMessages([
        { role: 'model', content: `Hello! I'm ready to chat. I've been configured to speak with the following tone: ${profile.tone}` }
      ]);
    }
  }, [profile, navigate, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        profile,
        message: userMsg,
        history: messages
      });

      if (response.data.success) {
        setMessages(prev => [...prev, { role: 'model', content: response.data.reply }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: 'Oops, something went wrong formatting my response. Let me try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!profile) return null;

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 80px)', width: '100%' }}>
      {/* Sidebar for profile details */}
      <div 
        className="glass-card" 
        style={{ 
          width: showProfile ? '300px' : '0px', 
          overflow: 'hidden', 
          transition: 'width 0.3s ease',
          borderRight: showProfile ? '1px solid var(--border-color)' : 'none',
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ padding: '1.5rem', width: '300px' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bot size={20} className="text-gradient" /> Cloned Persona
          </h3>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tone</span>
            <p style={{ textTransform: 'capitalize' }}>{profile.tone}</p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Style</span>
            <p style={{ fontSize: '0.9rem' }}>{profile.style}</p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Traits</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
              {profile.traits?.map((trait, i) => (
                <span key={i} style={{ background: 'var(--bg-tertiary)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem' }}>
                  {trait}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Typical Phrases</span>
            <ul style={{ paddingLeft: '1.2rem', marginTop: '0.5rem', fontSize: '0.9rem' }}>
              {profile.typicalPhrases?.map((phrase, i) => (
                <li key={i}>{phrase}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 10 }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.5rem', borderRadius: '50%' }}
            onClick={() => setShowProfile(!showProfile)}
            title="Toggle Profile Data"
          >
            <Info size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {messages.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  alignItems: 'flex-start',
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <div style={{ 
                  width: '36px', height: '36px', borderRadius: '50%', 
                  background: msg.role === 'user' ? 'var(--accent-color)' : 'var(--bg-tertiary)',
                  border: msg.role === 'model' ? '1px solid var(--border-color)' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} className="text-gradient" />}
                </div>
                <div style={{ 
                  background: msg.role === 'user' ? 'var(--accent-color)' : 'var(--bg-tertiary)',
                  padding: '1rem 1.25rem',
                  borderRadius: '16px',
                  borderTopRightRadius: msg.role === 'user' ? 0 : '16px',
                  borderTopLeftRadius: msg.role === 'model' ? 0 : '16px',
                  maxWidth: '80%',
                  lineHeight: 1.6
                }}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                <div style={{ 
                  width: '36px', height: '36px', borderRadius: '50%', 
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Bot size={18} className="text-gradient" />
                </div>
                <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '16px', borderTopLeftRadius: 0 }}>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', height: '20px' }}>
                    <span className="dot-typing" style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%', animation: 'pulse 1s infinite' }}></span>
                    <span className="dot-typing" style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%', animation: 'pulse 1s infinite 0.2s' }}></span>
                    <span className="dot-typing" style={{ width: '6px', height: '6px', background: 'var(--text-secondary)', borderRadius: '50%', animation: 'pulse 1s infinite 0.4s' }}></span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.5rem', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            <textarea
              className="input-text glass-card"
              style={{ 
                paddingRight: '3.5rem', 
                resize: 'none', 
                height: '60px', 
                lineHeight: '28px',
                borderRadius: '30px'
              }}
              placeholder="Message the cloned persona..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button 
              className="btn btn-primary"
              style={{ 
                position: 'absolute', 
                right: '8px', 
                top: '8px', 
                bottom: '8px',
                width: '44px',
                height: '44px',
                padding: 0,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
            >
              <Send size={18} />
            </button>
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
            AI Personality Cloner can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
