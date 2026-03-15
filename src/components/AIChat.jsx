import React, { useState, useRef, useEffect } from 'react';

const STATIC_RESPONSES = {
  'ocean pollution': 'Ocean pollution is a mix of chemicals and trash, most of which comes from land sources and is washed or blown into the ocean.',
  'ships': 'Ships cause massive noise pollution in the ocean, disrupting marine life communication and navigation.',
  'sonar': 'Military sonar systems emit intense sound waves. MFAS and LFAS can cause inner ear damage to whales and dolphins, sometimes leading to mass strandings.',
  'mining': 'Deep-sea mining stirs up sediment plumes and creates noise that can choke and deafen deep-sea creatures, disrupting ancient ecosystems.',
  'explosions': 'Underwater explosions from testing or warfare cause devastating shockwaves that can instantly kill marine life in the vicinity.',
  'default': 'The ocean is vast and full of mysteries, but also facing unprecedented threats. Could you ask specifically about ships, sonar, mining, explosions, or general ocean pollution?',
};

const getAIResponse = (userText) => {
  const text = userText.toLowerCase();
  for (const [key, value] of Object.entries(STATIC_RESPONSES)) {
    if (key !== 'default' && text.includes(key)) {
      return value;
    }
  }
  return STATIC_RESPONSES['default'];
};

const AIChat = () => {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your Ocean Guide. Ask me anything about ocean pollution, ships, sonar, deep-sea mining, or underwater explosions.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponseText = getAIResponse(userMessage.text);
      setMessages((prev) => [...prev, { sender: 'ai', text: aiResponseText }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && (
           <div className="message ai">
              <span style={{ fontStyle: 'italic', opacity: 0.7 }}>Typing...</span>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form className="chat-input-wrapper" onSubmit={handleSend}>
        <input
          type="text"
          className="chat-input"
          placeholder="Ask about the ocean..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="chat-send" disabled={!input.trim()}>
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
           </svg>
        </button>
      </form>
    </div>
  );
};

export default AIChat;
