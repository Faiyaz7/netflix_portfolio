import React from 'react';
import './AboutMe.css';
import { getAboutPage } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const AboutMe: React.FC = () => {
  const { data, error, loading } = useDatoCMSData(getAboutPage);

  if (loading) return <div>Loading...</div>;
  if (error) return <div role="alert">Could not load the About page: {error}</div>;
  if (!data) return <div className="about-me-container">Add your About page in DatoCMS.</div>;

  return (
    <div className="about-me-container">
      <div className="about-me-box">
        <h1>{data.heading}</h1>
        {data.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default AboutMe; 