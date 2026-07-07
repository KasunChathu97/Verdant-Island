import React from 'react';
import styled from 'styled-components';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: var(--secondary-color);
  color: var(--white);
  padding: 3rem 0 1rem 0;
  margin-top: 4rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    margin-bottom: 1rem;
    color: var(--primary-color);
  }
  
  p {
    line-height: 1.6;
    margin-bottom: 0.5rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    color: var(--white);
    font-size: 1.5rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: var(--primary-color);
    }
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>Travel Lanka</h3>
          <p>Discover the beauty of Sri Lanka with our curated travel experiences.</p>
          <SocialLinks>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </SocialLinks>
        </FooterSection>
        
        <FooterSection>
          <h3>Quick Links</h3>
          <p><a href="/">Home</a></p>
          <p><a href="/about">About</a></p>
          <p><a href="/packages">Packages</a></p>
          <p><a href="/contact">Contact</a></p>
        </FooterSection>
        
        <FooterSection>
          <h3>Contact Info</h3>
          <p>📍 Colombo, Sri Lanka</p>
          <p>📞 +94 77 123 4567</p>
          <p>✉️ info@travel-lanka.com</p>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <p>&copy; 2024 Travel Lanka. All rights reserved.</p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;