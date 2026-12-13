// types.ts

export interface ProfileBanner {
  headline: string;
  resumeLink: string;
  linkedinLink: string;
  profileSummary: string;
}

export interface HomePageCard {
  title: string | null;
  destinationPath: string | null;
  image: { url: string } | null;
}

export interface HomePageProfile {
  profileKey: string | null;
  backgroundGif: { url: string } | null;
  topPicksHeading: string | null;
  topPicksCards: HomePageCard[] | null;
  continueWatchingHeading: string | null;
  continueWatchingCards: HomePageCard[] | null;
}

export interface WorkPermit {
  visaStatus: string;
  expiryDate: string;
  summary: string;
  additionalInfo: string;
}

export interface TimelineItem {
  timelineType: 'work' | 'education';
  name: string;
  title: string;
  techStack: string;
  summaryPoints: string;
  dateRange: string;
}

export interface Project {
  title: string;
  description: string;
  techUsed: string;
  image: { url: string } | null;
}

export interface Certification {
  title: string;
  issuer: string;
  issuedDate: string;
  link: string;
  iconName: string;
}

export interface ContactMe {
  profilePicture: { url: string } | null;
  name: string;
  title: string;
  summary: string;
  companyUniversity: string;
  linkedinLink: string;
  email: string;
  phoneNumber: string;
  contactPrompt: string;
  coffeeMessage: string;
}

export interface Skill { 
  name: string;
  category: string;
  description: string;
  icon: string;
}

export interface AboutPage {
  heading: string;
  body: string;
}

export interface PageIntroduction {
  heading: string;
  intro: string;
}

export interface BlogPost {
  title: string;
  platform: string;
  link: string;
  description: string;
}

export interface Book {
  title: string;
  author: string;
  description: string;
  cover: { url: string } | null;
}

export interface MusicPage {
  quote: string;
  genresHeading: string;
  genres: string;
  albumsHeading: string;
}

export interface MusicAlbum {
  title: string;
  artist: string;
  image: { url: string } | null;
}

export interface PlaceVisited {
  name: string;
  location: string;
  description: string;
  image: { url: string } | null;
}

export interface Recommendation {
  name: string;
  role: string;
  date: string;
  body: string;
  photo: { url: string } | null;
}
