// queries/getProfileBanner.ts
import datoCMSClient from './datoCMSClient';
import { ProfileBanner } from '../types';

const GET_PROFILE_BANNER = `
{
  profileBanner {
    headline
    resumeLink
    linkedinLink
    profileSummary
  }
}
`;

export async function getProfileBanner(): Promise<ProfileBanner | null> {
  try {
    const data = await datoCMSClient.request<{ profileBanner: ProfileBanner | null }>(GET_PROFILE_BANNER);
    return data.profileBanner;
  } catch (err: any) {
    if (err.response?.errors) {
      console.error("DatoCMS Error Details:", err.response.errors);
    }
    console.error("Error fetching profile banner:", err);
    throw err;
  }
}
