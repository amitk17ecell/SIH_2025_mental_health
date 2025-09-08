import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-robot',
      title: 'AI Chatbot',
      description: 'Get immediate support and guidance from our AI-powered chatbot, available 24/7.'
    },
    {
      icon: 'fas fa-calendar-check',
      title: 'Booking System',
      description: 'Schedule appointments with certified counselors and mental health professionals.'
    },
    {
      icon: 'fas fa-book-open',
      title: 'Resource Hub',
      description: 'Access a library of articles, videos, and tools for mental wellness.'
    },
    {
      icon: 'fas fa-users',
      title: 'Peer Support Forum',
      description: 'Connect with other students in a safe, moderated community space.'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Admin Dashboard',
      description: 'Monitor trends and access anonymous analytics to improve services.'
    },
    {
      icon: 'fas fa-lock',
      title: 'Confidential & Secure',
      description: 'Your privacy is our priority. All data is encrypted and anonymized.'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">Key Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <i className={`${feature.icon} feature-icon`}></i>
              <h3 className="feature-title">{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;