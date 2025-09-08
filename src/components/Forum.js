import React, { useState } from 'react';

const Forum = () => {
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      title: 'Feeling overwhelmed with finals', 
      content: 'Is anyone else struggling to manage stress during finals season? Looking for tips.', 
      author: 'Anonymous', 
      date: '2 days ago', 
      comments: 12 
    },
    { 
      id: 2, 
      title: 'Sleep issues', 
      content: 'I\'ve been having trouble sleeping lately. Any suggestions for improving sleep quality?', 
      author: 'Anonymous', 
      date: '5 days ago', 
      comments: 8 
    }
  ]);

  const [newPost, setNewPost] = useState({ title: '', content: '' });

  const handleSubmitPost = (e) => {
    e.preventDefault();
    const post = {
      id: posts.length + 1,
      title: newPost.title,
      content: newPost.content,
      author: 'Anonymous',
      date: 'Just now',
      comments: 0
    };
    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '' });
  };

  return (
    <section className="forum">
      <div className="container">
        <h2 className="section-title">Peer Support Forum</h2>
        
        <div className="forum-container">
          <div className="new-post-form">
            <h3>Create a New Post</h3>
            <form onSubmit={handleSubmitPost}>
              <input
                type="text"
                placeholder="Post title"
                value={newPost.title}
                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                required
              />
              <textarea
                placeholder="Share your thoughts..."
                value={newPost.content}
                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                required
              ></textarea>
              <button type="submit" className="btn btn-primary">
                Post Anonymously
              </button>
            </form>
          </div>
          
          <div className="posts-list">
            {posts.map(post => (
              <div key={post.id} className="post">
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <div className="post-meta">
                  <span>By {post.author}</span>
                  <span>{post.date}</span>
                  <span>{post.comments} comments</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Forum;