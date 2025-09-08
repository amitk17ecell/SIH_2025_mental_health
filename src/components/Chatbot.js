import React, { useState } from 'react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm here to help with mental health support. How are you feeling today?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    
    // Add user message
    setMessages([...messages, { text: inputValue, sender: 'user' }]);
    
    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "I understand how that might make you feel. Have you tried any coping strategies?",
        "Thank you for sharing. Would you like me to suggest some relaxation techniques?",
        "I'm here to listen. Would it help to talk more about what's been on your mind?",
        "Many students experience similar feelings. You're not alone in this.",
        "Would you like me to help you schedule a session with a counselor?"
      ];
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      setMessages(prev => [...prev, { text: randomResponse, sender: 'bot' }]);
    }, 1000);
    
    setInputValue('');
  };

  return (
    <section className="chatbot-demo">
      <div className="container">
        <h2 className="section-title">AI Mental Health Chatbot</h2>
        <div className="chat-container">
          <div className="chat-header">
            <i className="fas fa-robot chat-icon"></i>
            <span>MindBot - Mental Health Assistant</span>
          </div>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender === 'bot' ? 'bot-message' : 'user-message'}`}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Type your message here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button className="btn btn-primary" onClick={handleSendMessage}>
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chatbot;