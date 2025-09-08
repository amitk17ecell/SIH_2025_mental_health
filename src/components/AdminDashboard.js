import React from 'react';

const AdminDashboard = () => {
  // Mock data for charts
  const anxietyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Anxiety Cases',
      data: [12, 19, 8, 15, 18],
      borderColor: '#58a6ff',
      tension: 0.1
    }]
  };

  const bookingData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Bookings per Week',
      data: [24, 18, 22, 30],
      backgroundColor: '#3fb950',
    }]
  };

  const resourceStats = {
    videos: 42,
    articles: 78,
    podcasts: 15,
    totalUsers: 243
  };

  return (
    <section className="admin-dashboard">
      <div className="container">
        <h2 className="section-title">Admin Dashboard</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{resourceStats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Articles</h3>
            <p className="stat-number">{resourceStats.articles}</p>
          </div>
          <div className="stat-card">
            <h3>Videos</h3>
            <p className="stat-number">{resourceStats.videos}</p>
          </div>
          <div className="stat-card">
            <h3>Podcasts</h3>
            <p className="stat-number">{resourceStats.podcasts}</p>
          </div>
        </div>
        
        <div className="charts-container">
          <div className="chart">
            <h3>Anxiety Cases Over Time</h3>
            <div className="chart-placeholder">
              <p>Chart.js would display here with real data</p>
              <p>Data: {anxietyData.datasets[0].data.join(', ')}</p>
            </div>
          </div>
          
          <div className="chart">
            <h3>Weekly Bookings</h3>
            <div className="chart-placeholder">
              <p>Chart.js would display here with real data</p>
              <p>Data: {bookingData.datasets[0].data.join(', ')}</p>
            </div>
          </div>
        </div>
        
        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <ul>
            <li>5 new users registered today</li>
            <li>3 counseling sessions booked in the last hour</li>
            <li>2 new forum posts created</li>
            <li>12 chatbot conversations today</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;