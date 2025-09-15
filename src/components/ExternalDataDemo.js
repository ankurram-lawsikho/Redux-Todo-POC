import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchPosts, 
  fetchUsers, 
  fetchCatFact, 
  fetchDogImage, 
  fetchQuote, 
  fetchAllData,
  clearError,
  clearData
} from '../store/slices/externalDataSlice';

const ExternalDataDemo = () => {
  const dispatch = useDispatch();
  const { 
    posts, 
    users, 
    catFact, 
    dogImage, 
    quote, 
    loading, 
    error, 
    lastFetch 
  } = useSelector((state) => state.externalData);

  const handleFetchPosts = () => {
    dispatch(fetchPosts());
  };

  const handleFetchUsers = () => {
    dispatch(fetchUsers());
  };

  const handleFetchCatFact = () => {
    dispatch(fetchCatFact());
  };

  const handleFetchDogImage = () => {
    dispatch(fetchDogImage());
  };

  const handleFetchQuote = () => {
    dispatch(fetchQuote());
  };

  const handleFetchAll = () => {
    dispatch(fetchAllData());
  };

  const handleClearError = (type) => {
    dispatch(clearError(type));
  };

  const handleClearData = (type) => {
    dispatch(clearData(type));
  };

  return (
    <div className="external-data-demo">
      <h2>🌐 External API Demo</h2>
      <p className="demo-description">
        This demonstrates async thunks with real external APIs. 
        Click the buttons below to fetch data from different free APIs.
      </p>

      <div className="api-controls">
        <div className="control-group">
          <h3>Individual API Calls</h3>
          <div className="button-grid">
            <button 
              onClick={handleFetchPosts}
              disabled={loading.posts}
              className="api-btn posts-btn"
            >
              {loading.posts ? 'Loading...' : '📝 Fetch Posts'}
            </button>
            
            <button 
              onClick={handleFetchUsers}
              disabled={loading.users}
              className="api-btn users-btn"
            >
              {loading.users ? 'Loading...' : '👥 Fetch Users'}
            </button>
            
            <button 
              onClick={handleFetchCatFact}
              disabled={loading.catFact}
              className="api-btn cat-btn"
            >
              {loading.catFact ? 'Loading...' : '🐱 Cat Fact'}
            </button>
            
            <button 
              onClick={handleFetchDogImage}
              disabled={loading.dogImage}
              className="api-btn dog-btn"
            >
              {loading.dogImage ? 'Loading...' : '🐕 Dog Image'}
            </button>
            
            <button 
              onClick={handleFetchQuote}
              disabled={loading.quote}
              className="api-btn quote-btn"
            >
              {loading.quote ? 'Loading...' : '💬 Random Quote'}
            </button>
          </div>
        </div>

        <div className="control-group">
          <h3>Batch Operations</h3>
          <div className="button-grid">
            <button 
              onClick={handleFetchAll}
              disabled={loading.allData}
              className="api-btn all-btn"
            >
              {loading.allData ? 'Loading All...' : '🚀 Fetch All Data'}
            </button>
            
            <button 
              onClick={() => handleClearData()}
              className="api-btn clear-btn"
            >
              🗑️ Clear All Data
            </button>
          </div>
        </div>
      </div>

      {/* Error Messages */}
      {Object.entries(error).map(([type, errorMsg]) => 
        errorMsg && (
          <div key={type} className="error-message">
            <span className="error-icon">⚠️</span>
            <div className="error-content">
              <strong>{type} Error:</strong> {errorMsg}
              <button 
                onClick={() => handleClearError(type)}
                className="clear-error-btn"
              >
                ✕
              </button>
            </div>
          </div>
        )
      )}

      {/* Data Display */}
      <div className="data-display">
        {/* Posts */}
        {posts.length > 0 && (
          <div className="data-section">
            <h3>📝 Posts ({posts.length})</h3>
            <div className="posts-grid">
              {posts.map(post => (
                <div key={post.id} className="post-card">
                  <h4>{post.title}</h4>
                  <p>{post.body}</p>
                  <small>User ID: {post.userId}</small>
                </div>
              ))}
            </div>
            <button 
              onClick={() => handleClearData('posts')}
              className="clear-data-btn"
            >
              Clear Posts
            </button>
          </div>
        )}

        {/* Users */}
        {users.length > 0 && (
          <div className="data-section">
            <h3>👥 Users ({users.length})</h3>
            <div className="users-grid">
              {users.map(user => (
                <div key={user.id} className="user-card">
                  <h4>{user.name}</h4>
                  <p>@{user.username}</p>
                  <p>{user.email}</p>
                  <p>{user.phone}</p>
                  <small>{user.website}</small>
                </div>
              ))}
            </div>
            <button 
              onClick={() => handleClearData('users')}
              className="clear-data-btn"
            >
              Clear Users
            </button>
          </div>
        )}

        {/* Cat Fact */}
        {catFact && (
          <div className="data-section">
            <h3>🐱 Cat Fact</h3>
            <div className="fact-card">
              <p>"{catFact.fact}"</p>
              <small>Length: {catFact.length} characters</small>
            </div>
            <button 
              onClick={() => handleClearData('catFact')}
              className="clear-data-btn"
            >
              Clear Cat Fact
            </button>
          </div>
        )}

        {/* Dog Image */}
        {dogImage && (
          <div className="data-section">
            <h3>🐕 Random Dog</h3>
            <div className="image-card">
              <img 
                src={dogImage.message} 
                alt="Random dog" 
                className="dog-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="image-error" style={{ display: 'none' }}>
                <p>Failed to load image</p>
                <p>URL: {dogImage.message}</p>
              </div>
              <small>Status: {dogImage.status}</small>
            </div>
            <button 
              onClick={() => handleClearData('dogImage')}
              className="clear-data-btn"
            >
              Clear Dog Image
            </button>
          </div>
        )}

        {/* Quote */}
        {quote && (
          <div className="data-section">
            <h3>💬 Random Quote</h3>
            <div className="quote-card">
              <blockquote>"{quote.content}"</blockquote>
              <cite>— {quote.author}</cite>
              <div className="quote-tags">
                {quote.tags.map(tag => (
                  <span key={tag} className="tag">#{tag}</span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => handleClearData('quote')}
              className="clear-data-btn"
            >
              Clear Quote
            </button>
          </div>
        )}
      </div>

      {/* Last Fetch Info */}
      {lastFetch && (
        <div className="last-fetch">
          <small>Last fetch: {new Date(lastFetch).toLocaleString()}</small>
        </div>
      )}
    </div>
  );
};

export default ExternalDataDemo;
