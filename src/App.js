import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Chatbot from './components/Chatbot';
import Booking from './components/Booking';
import ResourceHub from './components/ResourceHub';
import Forum from './components/Forum';
import AdminDashboard from './components/AdminDashboard';
import TechStack from './components/TechStack';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch(activeTab) {
      case 'chatbot':
        return <Chatbot />;
      case 'booking':
        return <Booking />;
      case 'resources':
        return <ResourceHub />;
      case 'forum':
        return <Forum />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <>
            <Hero />
            <Features />
            <TechStack />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;