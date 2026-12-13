// Reading.tsx

import React from 'react';
import './Reading.css';
import { getBooks, getReadingPage } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const Reading: React.FC = () => {
  const page = useDatoCMSData(getReadingPage);
  const books = useDatoCMSData(getBooks);

  if (page.loading || books.loading) return <div>Loading...</div>;
  if (page.error || books.error) {
    return <div role="alert">Could not load reading content: {page.error || books.error}</div>;
  }

  return (
    <div className="reading-container">
      <h2 className="reading-title">{page.data?.heading || 'Reading'}</h2>
      {page.data?.intro && <p className="reading-intro">{page.data.intro}</p>}
      <div className="books-grid">
        {books.data?.length ? books.data.map((book, index) => (
          <div key={index} className="book-card" style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}>
            {book.cover?.url && <img src={book.cover.url} alt={book.title} className="book-cover" />}
            <div className="book-info">
              <h3 className="book-title">{book.title}</h3>
              <h4 className="book-author">{book.author}</h4>
              <p className="book-description">{book.description}</p>
            </div>
          </div>
        )) : <p>Add books in DatoCMS.</p>}
      </div>
    </div>
  );
};

export default Reading;
