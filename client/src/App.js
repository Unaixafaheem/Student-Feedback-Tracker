import React, { useState, useEffect } from 'react';
import './App.css';

// API base URL
const API_URL = 'http://localhost:5000/api/feedback';

function App() {
  // useState hooks for form data and feedback list
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // useEffect hook to fetch feedback on component mount
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Function to fetch all feedbacks from backend
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      
      if (data.success) {
        setFeedbacks(data.data);
      } else {
        setError('Failed to load feedbacks');
      }
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
      setError('Unable to connect to server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!name.trim() || !message.trim()) {
      setError('Please fill in both name and message');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      // Send POST request to backend
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Feedback submitted successfully!');
        setName('');
        setMessage('');
        // Refresh feedback list
        fetchFeedbacks();
      } else {
        setError(data.message || 'Failed to submit feedback');
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
      setError('Unable to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📝</span>
            <h1>Student Feedback Tracker</h1>
          </div>
          <p className="subtitle">Share your thoughts and help improve our class</p>
        </div>
      </header>

      <main className="main-content">
        {/* Feedback Form Section */}
        <section className="form-section">
          <div className="form-card">
            <h2 className="section-title">Submit Your Feedback</h2>
            
            <form onSubmit={handleSubmit} className="feedback-form">
              {/* Name Input Field */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={100}
                />
              </div>

              {/* Message Input Field */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">Your Message</label>
                <textarea
                  id="message"
                  className="form-textarea"
                  placeholder="Share your feedback, suggestions, or comments..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  maxLength={1000}
                />
              </div>

              {/* Error Message */}
              {error && <div className="alert alert-error">{error}</div>}
              
              {/* Success Message */}
              {success && <div className="alert alert-success">{success}</div>}

              {/* Submit Button */}
              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        </section>

        {/* Feedback List Section */}
        <section className="feedback-section">
          <div className="feedback-header">
            <h2 className="section-title">All Feedback</h2>
            <span className="feedback-count">{feedbacks.length} submissions</span>
          </div>

          {/* Loading State */}
          {loading && feedbacks.length === 0 && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading feedbacks...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && feedbacks.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">💬</span>
              <p>No feedback yet. Be the first to share your thoughts!</p>
            </div>
          )}

          {/* Feedback Cards */}
          <div className="feedback-list">
            {feedbacks.map((feedback) => (
              <div key={feedback._id} className="feedback-card">
                <div className="feedback-card-header">
                  <div className="avatar">
                    {feedback.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="feedback-meta">
                    <h3 className="feedback-name">{feedback.name}</h3>
                    <span className="feedback-date">{formatDate(feedback.createdAt)}</span>
                  </div>
                </div>
                <p className="feedback-message">{feedback.message}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Student Feedback Tracker | Built with MERN Stack</p>
      </footer>
    </div>
  );
}

export default App;

