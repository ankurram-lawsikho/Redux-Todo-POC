import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearData } from '../store/slices/externalDataSlice';

const QuoteDisplay = () => {
  const dispatch = useDispatch();
  const { quote, error } = useSelector((state) => state.externalData);

  const handleClearQuote = () => {
    dispatch(clearData('quote'));
  };

  if (!quote) {
    return null;
  }

  return (
    <div className="quote-display">
      <div className="quote-content">
        <div className="quote-icon">💬</div>
        <div className="quote-text">
          <blockquote>"{quote.content}"</blockquote>
          <cite>— {quote.author}</cite>
          {quote.tags && quote.tags.length > 0 && (
            <div className="quote-tags">
              {quote.tags.slice(0, 3).map(tag => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>
        <button 
          className="clear-quote-btn"
          onClick={handleClearQuote}
          title="Remove quote"
        >
          ✕
        </button>
      </div>
      
      {error.quote && (
        <div className="quote-error">
          <span className="error-icon">⚠️</span>
          <span>Failed to load quote: {error.quote}</span>
        </div>
      )}
    </div>
  );
};

export default QuoteDisplay;
