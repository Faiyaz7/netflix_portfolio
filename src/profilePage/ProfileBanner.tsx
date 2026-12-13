import React from 'react';
import './ProfileBanner.css';
import PlayButton from '../components/PlayButton';
import MoreInfoButton from '../components/MoreInfoButton';
import { getProfileBanner } from '../queries/getProfileBanner';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const ProfileBanner: React.FC = () => {
  const { data: bannerData, error, loading } = useDatoCMSData(getProfileBanner);
  if (loading) return <div>Loading...</div>;
  if (error) return <div role="alert">Could not load profile content: {error}</div>;
  if (!bannerData) return <div>Add your profile banner in DatoCMS.</div>;

  const handlePlayClick = () => {
    window.open(bannerData.resumeLink, '_blank');
  };

  const handleLinkedinClick = () => { 
    window.open(bannerData.linkedinLink, '_blank');
  }

  // Split the headline into name and role
  const [name] = bannerData.headline.split(' - ');

  return (
    <div className="profile-banner">
      <div className="banner-content">
        <div className="banner-titles">
          <h1 className="banner-headline" id='headline'>{name}</h1>
          {/* <h2 className="banner-subheadline">{role}</h2> */}
        </div>
        <p className="banner-description">
          {bannerData.profileSummary}
        </p>

        <div className="banner-buttons">
          <PlayButton onClick={handlePlayClick} label="Resume" />
          <MoreInfoButton onClick={handleLinkedinClick} label="Linkedin" />
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
