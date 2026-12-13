import React from 'react';
import './PlacesVisited.css';
import { getPlacesPage, getPlacesVisited } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const PlacesVisited: React.FC = () => {
  const page = useDatoCMSData(getPlacesPage);
  const places = useDatoCMSData(getPlacesVisited);

  if (page.loading || places.loading) return <div>Loading...</div>;
  if (page.error || places.error) {
    return <div role="alert">Could not load travel content: {page.error || places.error}</div>;
  }

  return (
    <div className="places-container">
      <h2>{page.data?.heading || 'Places visited'}</h2>
      {page.data?.intro && <p>{page.data.intro}</p>}
      <div className="places-grid">
        {places.data?.length ? places.data.map((place, index) => (
          <article className="place-card" key={`${place.name}-${index}`}>
            {place.image?.url && <img src={place.image.url} alt={place.name} />}
            <div>
              <h3>{place.name}</h3>
              {place.location && <p>{place.location}</p>}
              {place.description && <p>{place.description}</p>}
            </div>
          </article>
        )) : <p>Add places in DatoCMS.</p>}
      </div>
    </div>
  );
};

export default PlacesVisited;
