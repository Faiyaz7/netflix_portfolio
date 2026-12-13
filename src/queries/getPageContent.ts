import datoCMSClient from './datoCMSClient';
import {
  AboutPage,
  BlogPost,
  Book,
  HomePageProfile,
  MusicAlbum,
  MusicPage,
  PageIntroduction,
  PlaceVisited,
  Recommendation,
} from '../types';

export async function getHomePageProfiles(): Promise<HomePageProfile[]> {
  const data = await datoCMSClient.request<{ allHomePageProfiles: HomePageProfile[] }>(`
    query {
      allHomePageProfiles {
        profileKey
        backgroundGif {
          url
        }
        topPicksHeading
        topPicksCards {
          title
          destinationPath
          image {
            url
          }
        }
        continueWatchingHeading
        continueWatchingCards {
          title
          destinationPath
          image {
            url
          }
        }
      }
    }
  `);
  return data.allHomePageProfiles;
}

export async function getAboutPage(): Promise<AboutPage | null> {
  const data = await datoCMSClient.request<{ aboutPage: AboutPage | null }>(`
    query {
      aboutPage {
        heading
        body
      }
    }
  `);
  return data.aboutPage;
}

export async function getBlogPage(): Promise<PageIntroduction | null> {
  const data = await datoCMSClient.request<{ blogPage: PageIntroduction | null }>(`
    query {
      blogPage {
        heading
        intro
      }
    }
  `);
  return data.blogPage;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const data = await datoCMSClient.request<{ allBlogPosts: BlogPost[] }>(`
    query {
      allBlogPosts {
        title
        platform
        link
        description
      }
    }
  `);
  return data.allBlogPosts;
}

export async function getReadingPage(): Promise<PageIntroduction | null> {
  const data = await datoCMSClient.request<{ readingPage: PageIntroduction | null }>(`
    query {
      readingPage {
        heading
        intro
      }
    }
  `);
  return data.readingPage;
}

export async function getBooks(): Promise<Book[]> {
  const data = await datoCMSClient.request<{ allBooks: Book[] }>(`
    query {
      allBooks {
        title
        author
        description
        cover {
          url
        }
      }
    }
  `);
  return data.allBooks;
}

export async function getMusicPage(): Promise<MusicPage | null> {
  const data = await datoCMSClient.request<{ musicPage: MusicPage | null }>(`
    query {
      musicPage {
        quote
        genresHeading
        genres
        albumsHeading
      }
    }
  `);
  return data.musicPage;
}

export async function getMusicAlbums(): Promise<MusicAlbum[]> {
  const data = await datoCMSClient.request<{ allMusicAlbums: MusicAlbum[] }>(`
    query {
      allMusicAlbums {
        title
        artist
        image {
          url
        }
      }
    }
  `);
  return data.allMusicAlbums;
}

export async function getPlacesPage(): Promise<PageIntroduction | null> {
  const data = await datoCMSClient.request<{ placesPage: PageIntroduction | null }>(`
    query {
      placesPage {
        heading
        intro
      }
    }
  `);
  return data.placesPage;
}

export async function getPlacesVisited(): Promise<PlaceVisited[]> {
  const data = await datoCMSClient.request<{ allPlaceVisiteds: PlaceVisited[] }>(`
    query {
      allPlaceVisiteds {
        name
        location
        description
        image {
          url
        }
      }
    }
  `);
  return data.allPlaceVisiteds;
}

export async function getRecommendationsPage(): Promise<PageIntroduction | null> {
  const data = await datoCMSClient.request<{ recommendationsPage: PageIntroduction | null }>(`
    query {
      recommendationsPage {
        heading
        intro
      }
    }
  `);
  return data.recommendationsPage;
}

export async function getRecommendations(): Promise<Recommendation[]> {
  const data = await datoCMSClient.request<{ allRecommendations: Recommendation[] }>(`
    query {
      allRecommendations {
        name
        role
        date
        body
        photo {
          url
        }
      }
    }
  `);
  return data.allRecommendations;
}
