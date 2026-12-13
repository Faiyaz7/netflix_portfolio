import React from 'react';
import './Blogs.css';
import { FaMedium, FaDev } from 'react-icons/fa';
import { getBlogPage, getBlogPosts } from '../queries/getPageContent';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const Blogs: React.FC = () => {
  const page = useDatoCMSData(getBlogPage);
  const posts = useDatoCMSData(getBlogPosts);

  if (page.loading || posts.loading) return <div>Loading...</div>;
  if (page.error || posts.error) {
    return <div role="alert">Could not load blog content: {page.error || posts.error}</div>;
  }

  return (
    <div className="blogs-container">
      <h2 className="blogs-title">{page.data?.heading}</h2>
      {page.data?.intro && <p className="blogs-intro">{page.data.intro}</p>}
      <div className="blogs-grid">
        {posts.data?.length ? posts.data.map((blog, index) => {
          const icon = blog.platform.toLowerCase() === 'medium' ? <FaMedium /> : <FaDev />;
          return (
            <a href={blog.link} key={`${blog.title}-${index}`} target="_blank" rel="noopener noreferrer" className="blog-card" style={{ '--delay': `${index * 0.2}s` } as React.CSSProperties}>
              <div className="blog-icon animated-icon">{icon}</div>
              <div className="blog-info animated-text">
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-description">{blog.description}</p>
                <span className="blog-platform">{blog.platform}</span>
              </div>
            </a>
          );
        }) : <p>Add blog posts in DatoCMS.</p>}
      </div>
    </div>
  );
};

export default Blogs;
