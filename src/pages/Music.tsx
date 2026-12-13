import React from 'react';
import './Music.css';
import { getMusicAlbums, getMusicPage } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const Music: React.FC = () => {
  const page = useDatoCMSData(getMusicPage);
  const albums = useDatoCMSData(getMusicAlbums);

  if (page.loading || albums.loading) return <div>Loading...</div>;
  if (page.error || albums.error) {
    return <div role="alert">Could not load music content: {page.error || albums.error}</div>;
  }

  const genres = page.data?.genres.split(/\r?\n/).map((genre) => genre.trim()).filter(Boolean) || [];

  return (
    <div className="music-page">
      {page.data?.quote && <div className="quote"><p>{page.data.quote}</p></div>}

      <div className="genre-section">
        <h3>{page.data?.genresHeading || 'Genres'}</h3>
        <div className="genres">
          {genres.length ? genres.map((genre, index) => (
            <div key={index} className="genre-card" style={{ animationDelay: `${index * 0.2}s` }}>
              <p>{genre}</p>
            </div>
          )) : <p>Add genres in DatoCMS.</p>}
        </div>
      </div>

      <div className="albums-section">
        <h3>{page.data?.albumsHeading || 'Albums'}</h3>
        <div className="albums">
          {albums.data?.length ? albums.data.map((album, index) => (
            <div key={index} className="album-card" style={{ animationDelay: `${index * 0.3}s` }}>
              {album.image?.url && <img src={album.image.url} alt={album.title} className="album-image" />}
              <div className="album-details">
                <h4>{album.title}</h4>
                <p>by {album.artist}</p>
              </div>
            </div>
          )) : <p>Add albums in DatoCMS.</p>}
        </div>
      </div>
    </div>
  );
};

export default Music;
