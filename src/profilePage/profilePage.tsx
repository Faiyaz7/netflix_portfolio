import React from 'react';
import { useParams } from 'react-router-dom';
import './ProfilePage.css';

import ProfileBanner from './ProfileBanner';
import TopPicksRow from './TopPicksRow';
import ContinueWatching from './ContinueWatching';
import { getHomePageProfiles } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

type ProfileType = 'recruiter' | 'developer' | 'stalker' | 'adventurer';

const ProfilePage: React.FC = () => {
  const { profileName } = useParams<{ profileName: string }>();
  const { data: profiles, error, loading } = useDatoCMSData(getHomePageProfiles);

  const profile = ['recruiter', 'developer', 'stalker', 'adventurer'].includes(profileName!)
    ? (profileName as ProfileType)
    : 'recruiter';
  const pageProfile = profiles?.find((item) => item.profileKey === profile);

  if (loading) {
    return <div className="profile-page" role="status">Loading profile...</div>;
  }

  if (error) {
    return <div className="profile-page" role="alert">Could not load profile content: {error}</div>;
  }

  if (!pageProfile) {
    return (
      <div className="profile-page" role="status">
        Set up the {profile} profile in DatoCMS.
      </div>
    );
  }

  return (
    <>
      <div
        className="profile-page"
        style={{
          backgroundImage: pageProfile.backgroundGif?.url
            ? `url("${pageProfile.backgroundGif.url}")`
            : undefined,
        }}
      >
        <ProfileBanner />
      </div>
      <TopPicksRow
        heading={pageProfile.topPicksHeading || "Today's Top Picks"}
        cards={pageProfile.topPicksCards || []}
      />
      <ContinueWatching
        heading={pageProfile.continueWatchingHeading || 'Continue Watching'}
        cards={pageProfile.continueWatchingCards || []}
      />
    </>
  );
};

export default ProfilePage;
