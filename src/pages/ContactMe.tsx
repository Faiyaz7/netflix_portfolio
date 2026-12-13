import React from 'react';
import './ContactMe.css';
import { FaEnvelope, FaPhoneAlt, FaCoffee, FaLinkedin } from 'react-icons/fa';
import { getContactMe } from '../queries/getContactMe';
import { useDatoCMSData } from '../hooks/useDatoCMSData';

const ContactMe: React.FC = () => {
  const { data: userData, error, loading } = useDatoCMSData(getContactMe);
  if (loading) return <div>Loading...</div>;
  if (error) return <div role="alert">Could not load contact details: {error}</div>;
  if (!userData) return <div>Add your contact details in DatoCMS.</div>;

  return (
    <div className="contact-container">
      <div className="linkedin-badge-custom">
        {userData.profilePicture?.url && (
          <img src={userData.profilePicture.url} alt={userData.name} className="badge-avatar" />
        )}
        <div className="badge-content">
          <h3 className="badge-name">{userData.name}</h3>
          <p className="badge-title">{userData.title}</p>
          <p className="badge-description">
            {userData.summary}
          </p>
          <p className="badge-company">{userData.companyUniversity}</p>
          <a
            href={userData.linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
            className="badge-link"
          >
            <FaLinkedin className="linkedin-icon" /> View Profile
          </a>
        </div>
      </div>
      <div className="contact-header">
        {userData.contactPrompt && <p>{userData.contactPrompt}</p>}
      </div>
      <div className="contact-details">
        <div className="contact-item">
          <FaEnvelope className="contact-icon" />
          <a href={`mailto:${userData.email}`} className="contact-link">
            {userData.email}
          </a>
        </div>
        <div className="contact-item">
          <FaPhoneAlt className="contact-icon" />
          <a href={`tel:${userData.phoneNumber}`} className="contact-link">
            {userData.phoneNumber}
          </a>
        </div>
        <div className="contact-fun">
          {userData.coffeeMessage && <p>{userData.coffeeMessage}</p>}
          {userData.coffeeMessage && <FaCoffee className="coffee-icon" />}
        </div>
      </div>
    </div>
  );
};

export default ContactMe;
