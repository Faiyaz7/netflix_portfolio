import React from 'react';
import './Recommendations.css';
import { getRecommendations, getRecommendationsPage } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const Recommendations: React.FC = () => {
  const page = useDatoCMSData(getRecommendationsPage);
  const recommendations = useDatoCMSData(getRecommendations);

  if (page.loading || recommendations.loading) return <div>Loading...</div>;
  if (page.error || recommendations.error) {
    return <div role="alert">Could not load recommendations: {page.error || recommendations.error}</div>;
  }

  return (
    <div className="timeline-container">
      {page.data?.heading && <h2>{page.data.heading}</h2>}
      {page.data?.intro && <p>{page.data.intro}</p>}
      {recommendations.data?.length ? recommendations.data.map((recommendation, index) => (
        <article className="recommendation-card" key={`${recommendation.name}-${index}`}>
          <div className="recommendation-header">
            {recommendation.photo?.url && (
              <img src={recommendation.photo.url} alt={recommendation.name} className="profile-pic" />
            )}
            <div>
              <h3>{recommendation.name}</h3>
              {recommendation.role && <p>{recommendation.role}</p>}
              {recommendation.date && <p className="date">{recommendation.date}</p>}
            </div>
          </div>
          <div className="recommendation-body">
            {recommendation.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>
        </article>
      )) : <p>Add recommendations in DatoCMS.</p>}
    </div>
  );
};

export default Recommendations;
