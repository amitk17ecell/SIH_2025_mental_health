import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Student Mental Health Support</h1>
        <p>A safe space for students to find resources, connect with counselors, and support each other through their academic journey.</p>
        <div style={{ marginTop: '30px' }}>
          <button className="btn btn-primary" style={{ marginRight: '15px' }}>
            Get Started
          </button>
          <button className="btn">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;