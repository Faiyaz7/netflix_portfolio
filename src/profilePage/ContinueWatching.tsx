import React from 'react';
import { Link } from 'react-router-dom';
import './ContinueWatching.css';
import { HomePageCard } from '../types';
import { isCompleteHomePageCard } from './homePageCardUtils';

interface ContinueWatchingProps {
  heading: string;
  cards: HomePageCard[];
}

const ContinueWatching: React.FC<ContinueWatchingProps> = ({ heading, cards }) => {
  const visibleCards = cards.filter(isCompleteHomePageCard);

  return (
    <div className="continue-watching-row">
      <h2 className="row-title">{heading}</h2>
      <div className="card-row">
        {visibleCards.map((card, index) => (
          <Link to={card.destinationPath} key={`${card.destinationPath}-${index}`} className="pick-card">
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

export default ContinueWatching;
