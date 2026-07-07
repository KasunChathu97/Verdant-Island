import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import logo from '../assets/logo.png';

const NavContainer = styled.nav`
  background-color: #ffffff !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  opacity: 1 !important;
  transition: none !important;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  height: 100%;
  
  img {
    height: 50px;
    width: auto;
    margin-right: 10px;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
  
  span {
    font-size: 1.3rem;
    font-weight: bold;
    color: var(--primary-color);
    letter-spacing: 1px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  height: 100%;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: var(--text-dark);
  font-weight: 500;
  padding: 0.3rem 0;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
  text-decoration: none;
  position: relative;
  font-size: 1rem;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    transition: width 0.3s ease;
    border-radius: 2px;
  }
  
  &:hover {
    color: var(--primary-color);
    
    &::after {
      width: 100%;
    }
  }
  
  &.active {
    color: var(--primary-color);
    
    &::after {
      width: 100%;
    }
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.8rem;
  color: var(--text-dark);
  cursor: pointer;
  padding: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
    transform: scale(1.1);
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  display: none;
  flex-direction: column;
  background-color: #ffffff !important;
  padding: 1rem 2rem;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border-top: 1px solid rgba(0,0,0,0.05);
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  opacity: 1 !important;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
  }
`;

const MobileNavLink = styled(Link)`
  padding: 0.8rem 0;
  color: var(--text-dark);
  border-bottom: 1px solid #f0f0f0;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  font-weight: 500;
  background-color: transparent !important;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    color: var(--primary-color);
    padding-left: 0.5rem;
    background-color: transparent !important;
  }
  
  &.active {
    color: var(--primary-color);
    font-weight: 600;
  }
`;

const CloseButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-dark);
  cursor: pointer;
  align-self: flex-end;
  padding: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: var(--primary-color);
    transform: rotate(90deg);
  }
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <NavContainer>
      <NavContent>
        <Logo to="/">
          <img src={logo} alt="Logo" />
          <span>Travel Lanka</span>
        </Logo>
        
        <NavLinks>
          <NavLink 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={location.pathname === '/about' ? 'active' : ''}
          >
            About
          </NavLink>
          <NavLink 
            to="/packages" 
            className={location.pathname === '/packages' ? 'active' : ''}
          >
            Packages
          </NavLink>
          <NavLink 
            to="/contact" 
            className={location.pathname === '/contact' ? 'active' : ''}
          >
            Contact
          </NavLink>
        </NavLinks>
        
        <MobileMenuButton 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? '✕' : '☰'}
        </MobileMenuButton>
      </NavContent>
      
      <MobileMenu isOpen={isOpen}>
        <CloseButton onClick={() => setIsOpen(false)}>
          ✕
        </CloseButton>
        <MobileNavLink 
          to="/" 
          onClick={() => setIsOpen(false)}
          className={location.pathname === '/' ? 'active' : ''}
        >
          🏠 Home
        </MobileNavLink>
        <MobileNavLink 
          to="/about" 
          onClick={() => setIsOpen(false)}
          className={location.pathname === '/about' ? 'active' : ''}
        >
          ℹ️ About
        </MobileNavLink>
        <MobileNavLink 
          to="/packages" 
          onClick={() => setIsOpen(false)}
          className={location.pathname === '/packages' ? 'active' : ''}
        >
          📦 Packages
        </MobileNavLink>
        <MobileNavLink 
          to="/contact" 
          onClick={() => setIsOpen(false)}
          className={location.pathname === '/contact' ? 'active' : ''}
        >
          📬 Contact
        </MobileNavLink>
      </MobileMenu>
    </NavContainer>
  );
};

export default Navbar;