import React, { useState, useRef, useEffect } from 'react';
import './chatbot.css';

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const dropdownRef = useRef(null);
  const logoRef = useRef(null);
  const contentWrapperRef = useRef(null);
  const textareaRef = useRef(null);

  const handleSend = async () => {
    if (loading) return;

    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmedInput }]);
    setInput('');
    setLoading(true);

   
    // Simulate bot reply delay
    await new Promise((res) => setTimeout(res, 1000));
    const botReply = `You said: "${trimmedInput}"`;
    

    setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent newline
      handleSend();
    }
  };

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (contentWrapperRef.current) {
      contentWrapperRef.current.scrollTo({
        top: contentWrapperRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, loading]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        logoRef.current &&
        !logoRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <div className="app">
      <div className="top-bar">
        <div className="left-menu">
          <div className="logo" onClick={toggleDropdown} ref={logoRef}>
            <span>GAD</span>
            <span className="arrow">⌄</span>
          </div>
          {showDropdown && (
            <div className="dropdown" ref={dropdownRef}>
              <div className="dropdown-item">New Chat</div>
              <div className="dropdown-item">Clear History</div>
              <div className="dropdown-item">Settings</div>
            </div>
          )}
        </div>
        <div className="right-menu">
          <button className="login-button">Log in</button>
        </div>
      </div>

      <div className="content-wrapper" ref={contentWrapperRef}>
        <div className="main-content">
          <div className="chat-window">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="message bot">Typing...</div>}
          </div>

          <div className="input-area">
            <textarea
              ref={textareaRef}
              className="chat-input"
              placeholder="Ask anything"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              rows={1}
            />
            <button onClick={handleSend}>Send</button>
          </div>

          <div className="disclaimer">
            Chatbot GAD-CvSU CCAT can make mistakes. Check important info.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;