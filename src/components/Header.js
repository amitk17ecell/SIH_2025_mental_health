import React from 'react';

const Header = ({ activeTab, setActiveTab }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <i className="fas fa-brain logo-icon"></i>
            <span className="logo-text">MindHub</span>
          </div>
          
          <nav>
            <ul>
              <li>
                <button 
                  className={activeTab === 'home' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('home')}
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  className={activeTab === 'chatbot' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('chatbot')}
                >
                  AI Chatbot
                </button>
              </li>
              <li>
                <button 
                  className={activeTab === 'booking' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('booking')}
                >
                  Booking
                </button>
              </li>
              <li>
                <button 
                  className={activeTab === 'resources' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('resources')}
                >
                  Resources
                </button>
              </li>
              <li>
                <button 
                  className={activeTab === 'forum' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('forum')}
                >
                  Forum
                </button>
              </li>
              <li>
                <button 
                  className={activeTab === 'admin' ? 'btn btn-primary' : 'btn'} 
                  onClick={() => setActiveTab('admin')}
                >
                  Admin
                </button>
              </li>
            </ul>
          </nav>
          
          <div className="auth-buttons">
            <button className="btn">Sign In</button>
            <button className="btn btn-primary">Sign Up</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;