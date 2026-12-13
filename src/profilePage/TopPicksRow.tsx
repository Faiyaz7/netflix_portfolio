import React from 'react';
import { Link } from 'react-router-dom';
import './TopPicksRow.css';
import { HomePageCard } from '../types';
import { isCompleteHomePageCard } from './homePageCardUtils';

interface TopPicksRowProps {
  heading: string;
  cards: HomePageCard[];
}

const TopPicksRow: React.FC<TopPicksRowProps> = ({ heading, cards }) => {
  const visibleCards = cards.filter(isCompleteHomePageCard);

  return (
    <div className="top-picks-row">
      <h2 className="row-title">{heading}</h2>
      <div className="card-row">
        {visibleCards.map((card, index) => (
          <Link
            key={`${card.destinationPath}-${index}`}
            to={card.destinationPath}
            className="pick-card"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <img src={card.image.url} alt={card.title} className="pick-image" />
            <div className="overlay">
              <div className="pick-label">{card.title}</div>
            </div>
          </Link>
        ))}
      </div>
      {visibleCards.length === 0 && (
        <p role="status">Add cards to this row in DatoCMS.</p>
      )}
      {visibleCards.length !== cards.length && visibleCards.length > 0 && (
        <p role="alert">Some cards need a title, image, and internal page path.</p>
      )}
    </div>
  );
};

export default TopPicksRow;
