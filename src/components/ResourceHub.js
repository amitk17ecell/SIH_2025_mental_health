import React from 'react';

const ResourceHub = () => {
  const resources = {
    videos: [
      { title: 'Mindfulness Meditation', url: '#', duration: '10 min' },
      { title: 'Coping with Anxiety', url: '#', duration: '15 min' },
      { title: 'Building Resilience', url: '#', duration: '20 min' }
    ],
    articles: [
      { title: '10 Tips for Better Sleep', url: '#' },
      { title: 'Managing Academic Stress', url: '#' },
      { title: 'Building Healthy Relationships', url: '#' }
    ],
    podcasts: [
      { title: 'The Mental Health Podcast', url: '#', episodes: 24 },
      { title: 'Calm Mind Series', url: '#', episodes: 12 },
      { title: 'Student Wellness Guide', url: '#', episodes: 18 }
    ]
  };

  return (
    <section className="resource-hub">
      <div className="container">
        <h2 className="section-title">Mental Health Resources</h2>
        
        <div className="resources-container">
          <div className="resource-category">
            <h3><i className="fas fa-video"></i> Videos</h3>
            <div className="resource-list">
              {resources.videos.map((video, index) => (
                <div key={index} className="resource-item">
                  <h4>{video.title}</h4>
                  <p>Duration: {video.duration}</p>
                  <a href={video.url} className="btn">Watch</a>
                </div>
              ))}
            </div>
          </div>
          
          <div className="resource-category">
            <h3><i className="fas fa-file-alt"></i> Articles</h3>
            <div className="resource-list">
              {resources.articles.map((article, index) => (
                <div key={index} className="resource-item">
                  <h4>{article.title}</h4>
                  <a href={article.url} className="btn">Read</a>
                </div>
              ))}
            </div>
          </div>
          
          <div className="resource-category">
            <h3><i className="fas fa-podcast"></i> Podcasts</h3>
            <div className="resource-list">
              {resources.podcasts.map((podcast, index) => (
                <div key={index} className="resource-item">
                  <h4>{podcast.title}</h4>
                  <p>{podcast.episodes} episodes</p>
                  <a href={podcast.url} className="btn">Listen</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourceHub;