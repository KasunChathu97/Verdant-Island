import React from 'react';
import styled from 'styled-components';
import { 
  FaStar, 
  FaClock, 
  FaUsers, 
  FaMapMarkerAlt,
  FaUmbrellaBeach,
  FaMountain,
  FaTree,
  FaLeaf,
  FaCamera,
  FaPlane,
  FaArrowRight,
  FaHeart,
  FaShareAlt,
  FaCalendarAlt,
  FaTag,
  FaInfoCircle
} from 'react-icons/fa';

// Sample package images (replace with your actual images)
import culturalImage from '../assets/packages/cultural-tour.jpg';
import hillImage from '../assets/packages/hill-country.jpg';
import beachImage from '../assets/packages/beach-paradise.jpg';
import WildlifeImage from '../assets/packages/wildlife-safari.jpg';
import kandyImage from '../assets/packages/kandy-tour.jpg';
import nuwaraImage from '../assets/packages/nuwara-eliya.jpg';

const PackagesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 20px;
`;

// Hero Section
const HeroSection = styled.div`
  position: relative;
  text-align: center;
  padding: 5rem 2rem;
  background: linear-gradient(135deg, 
    #F5C842 0%, 
    #F3B33D 30%,
    #4CAF50 70%,
    #2E7D32 100%
  );
  border-radius: 30px;
  color: var(--white);
  margin-bottom: 4rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  
  &::before {
    content: '✈️';
    position: absolute;
    top: -30px;
    right: -20px;
    font-size: 8rem;
    opacity: 0.08;
    transform: rotate(20deg);
  }
  
  &::after {
    content: '🧳';
    position: absolute;
    bottom: -40px;
    left: -20px;
    font-size: 10rem;
    opacity: 0.06;
    transform: rotate(-15deg);
  }
  
  h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    font-weight: 800;
    position: relative;
    z-index: 1;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    color: #ffffff !important;
  }
  
  p {
    font-size: 1.2rem;
    max-width: 700px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
    opacity: 0.95;
    line-height: 1.8;
    color: #ffffff !important;
  }
  
  .hero-badges {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-top: 2rem;
    position: relative;
    z-index: 1;
    flex-wrap: wrap;
    
    span {
      background: rgba(255,255,255,0.2);
      padding: 0.6rem 1.5rem;
      border-radius: 50px;
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.95rem;
      border: 1px solid rgba(255,255,255,0.1);
      color: #ffffff !important;
      
      svg {
        color: var(--accent-color);
      }
    }
  }
  
  @media (max-width: 768px) {
    h1 {
      font-size: 2.5rem;
    }
    
    .hero-badges {
      gap: 1rem;
      
      span {
        font-size: 0.8rem;
        padding: 0.4rem 1rem;
      }
    }
  }
`;

// Filter Section
const FilterSection = styled.div`
  background: var(--white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 25px rgba(0,0,0,0.08);
  margin-bottom: 3rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  
  input, select {
    padding: 0.8rem 1.2rem;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    font-size: 1rem;
    min-width: 180px;
    transition: all 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(46, 125, 50, 0.1);
    }
  }
  
  button {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 0.8rem 2rem;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
    
    &:hover {
      background: var(--green-dark);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(46, 125, 50, 0.3);
    }
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    
    input, select {
      width: 100%;
    }
    
    button {
      width: 100%;
      justify-content: center;
    }
  }
`;

// Section Title
const SectionTitle = styled.h2`
  text-align: center;
  color: var(--primary-color);
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  
  span {
    color: var(--accent-color);
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: var(--text-dark);
  opacity: 0.7;
  margin-bottom: 3rem;
  font-size: 1.1rem;
`;

// Packages Grid
const PackagesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

// Package Card
const PackageCard = styled.div`
  background: var(--white);
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.4s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
    
    .image-container img {
      transform: scale(1.1);
    }
    
    .overlay {
      opacity: 1;
    }
  }
  
  .image-container {
    height: 220px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, 
      var(--primary-color), 
      var(--secondary-color)
    );
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    
    .package-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: var(--accent-color);
      color: var(--text-dark);
      padding: 0.3rem 1rem;
      border-radius: 50px;
      font-size: 0.75rem;
      font-weight: 600;
      backdrop-filter: blur(5px);
    }
    
    .rating-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(0,0,0,0.6);
      color: white;
      padding: 0.3rem 0.8rem;
      border-radius: 50px;
      font-size: 0.8rem;
      display: flex;
      align-items: center;
      gap: 0.3rem;
      backdrop-filter: blur(5px);
      
      svg {
        color: var(--accent-color);
      }
    }
    
    .placeholder-icon {
      font-size: 4rem;
      color: rgba(255,255,255,0.3);
    }
  }
  
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, 
      rgba(0,0,0,0) 0%,
      rgba(0,0,0,0.7) 100%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    display: flex;
    align-items: flex-end;
    padding: 2rem;
    
    .actions {
      display: flex;
      gap: 1rem;
      
      button {
        background: rgba(255,255,255,0.9);
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.3rem;
        transition: all 0.3s ease;
        
        &:hover {
          background: var(--primary-color);
          color: white;
          transform: translateY(-2px);
        }
      }
    }
  }
  
  .content {
    padding: 1.5rem;
    
    .title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.5rem;
      
      h3 {
        color: var(--primary-color);
        font-size: 1.3rem;
        margin: 0;
      }
    }
    
    .description {
      color: var(--text-dark);
      opacity: 0.7;
      font-size: 0.95rem;
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    
    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 0.8rem;
      margin: 1rem 0;
      
      .detail-item {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.85rem;
        color: var(--text-dark);
        opacity: 0.8;
        background: #f8f9fa;
        padding: 0.4rem 0.8rem;
        border-radius: 8px;
        
        svg {
          color: var(--primary-color);
          font-size: 0.9rem;
        }
      }
    }
    
    .bottom-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(0,0,0,0.05);
      
      .price {
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--primary-color);
        
        span {
          font-size: 0.9rem;
          font-weight: 400;
          color: var(--text-dark);
          opacity: 0.6;
        }
      }
      
      .book-btn {
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        padding: 0.7rem 1.8rem;
        border-radius: 50px;
        font-size: 0.95rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        transition: all 0.3s ease;
        cursor: pointer;
        
        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(46, 125, 50, 0.3);
        }
        
        svg {
          transition: transform 0.3s ease;
        }
        
        &:hover svg {
          transform: translateX(5px);
        }
      }
    }
  }
`;

// Package data with images
const packagesData = [
  {
    id: 1,
    title: "Cultural Triangle Tour",
    description: "Explore the ancient cities of Anuradhapura, Polonnaruwa, and Sigiriya with expert guides. Discover the rich history and heritage of Sri Lanka.",
    duration: "5 Days",
    groupSize: "4-8 People",
    location: "Cultural Triangle",
    price: "$450",
    rating: 4.8,
    reviews: 234,
    image: culturalImage,
    icon: FaCamera,
    badge: "Best Seller",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  },
  {
    id: 2,
    title: "Hill Country Escape",
    description: "Experience the scenic beauty of Kandy, Nuwara Eliya, and Ella with tea plantation visits. Perfect for nature lovers and photography enthusiasts.",
    duration: "4 Days",
    groupSize: "6-10 People",
    location: "Central Highlands",
    price: "$380",
    rating: 4.9,
    reviews: 189,
    image: hillImage,
    icon: FaMountain,
    badge: "Popular",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  },
  {
    id: 3,
    title: "Beach Paradise Retreat",
    description: "Relax on the pristine beaches of Bentota, Mirissa, and Tangalle with water sports. Enjoy the sun, sand, and sea in paradise.",
    duration: "6 Days",
    groupSize: "4-6 People",
    location: "Coastal Areas",
    price: "$520",
    rating: 4.7,
    reviews: 156,
    image: beachImage,
    icon: FaUmbrellaBeach,
    badge: "Luxury",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  },
  {
    id: 4,
    title: "Wildlife Safari Adventure",
    description: "Experience the thrill of wildlife safaris in Yala and Udawalawe national parks. Spot leopards, elephants, and exotic birds.",
    duration: "5 Days",
    groupSize: "4-8 People",
    location: "Southern Province",
    price: "$490",
    rating: 4.9,
    reviews: 210,
    image: WildlifeImage, // No image - will show placeholder
    icon: FaTree,
    badge: "Adventure",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  },
  {
    id: 5,
    title: "Kandy Cultural Tour",
    description: "Explore the sacred city of Kandy with the Temple of the Tooth, cultural performances, and beautiful botanical gardens.",
    duration: "3 Days",
    groupSize: "4-8 People",
    location: "Central Province",
    price: "$290",
    rating: 4.6,
    reviews: 145,
    image: kandyImage,
    icon: FaLeaf,
    badge: "Cultural",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  },
  {
    id: 6,
    title: "Nuwara Eliya Tour",
    description: "Experience the 'Little England' with lush tea gardens, cool mountain climate, and stunning waterfalls.",
    duration: "3 Days",
    groupSize: "4-8 People",
    location: "Central Highlands",
    price: "$329",
    rating: 4.8,
    reviews: 167,
    image: nuwaraImage,
    icon: FaMountain,
    badge: "Scenic",
    includes: ["Hotel", "Meals", "Transport", "Guide"]
  }
];

// Statistics Section
const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
  padding: 3rem;
  background: linear-gradient(135deg, 
    rgba(46, 125, 50, 0.05), 
    rgba(245, 200, 66, 0.05)
  );
  border-radius: 30px;
  border: 2px solid rgba(46, 125, 50, 0.1);
`;

const StatItem = styled.div`
  text-align: center;
  
  .number {
    font-size: 3rem;
    font-weight: 800;
    color: var(--primary-color);
    margin-bottom: 0.3rem;
  }
  
  .label {
    color: var(--text-dark);
    opacity: 0.7;
    font-size: 1rem;
  }
`;

// Call to Action
const CTASection = styled.div`
  background: linear-gradient(135deg, 
    #F5C842 0%, 
    #F3B33D 30%,
    #4CAF50 70%,
    #2E7D32 100%
  );
  padding: 3rem 2rem;
  border-radius: 20px;
  text-align: center;
  color: white;
  margin-top: 3rem;
  
  h2 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    max-width: 600px;
    margin: 0 auto 1.5rem;
    opacity: 0.95;
  }
  
  button {
    background: white;
    color: #2E7D32;
    border: none;
    padding: 0.8rem 2.5rem;
    border-radius: 50px;
    font-size: 1rem;
    font-weight: 600;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
  }
`;

const Packages = () => {
  return (
    <PackagesContainer>
      {/* Hero Section */}
      <HeroSection>
        <h1>✨ Our Travel Packages</h1>
        <p>
          Discover the perfect getaway with our carefully curated tour packages. 
          From cultural experiences to beach retreats, we have something for every traveler.
        </p>
        <div className="hero-badges">
          <span><FaMapMarkerAlt /> 50+ Destinations</span>
          <span><FaUsers /> 500+ Happy Travelers</span>
          <span><FaStar /> 4.9★ Average Rating</span>
        </div>
      </HeroSection>

      {/* Section Title */}
      <SectionTitle>Choose Your <span>Adventure</span></SectionTitle>
      <SectionSubtitle>Explore our wide range of tour packages designed for every type of traveler</SectionSubtitle>

      {/* Packages Grid */}
      <PackagesGrid>
        {packagesData.map(pkg => {
          const Icon = pkg.icon;
          return (
            <PackageCard key={pkg.id}>
              <div className="image-container">
                {pkg.image ? (
                  <img src={pkg.image} alt={pkg.title} />
                ) : (
                  <Icon className="placeholder-icon" />
                )}
                <span className="package-badge">{pkg.badge}</span>
                <span className="rating-badge">
                  <FaStar /> {pkg.rating}
                </span>
              </div>
              <div className="overlay">
                <div className="actions">
                  <button><FaHeart /> Save</button>
                  <button><FaShareAlt /> Share</button>
                </div>
              </div>
              <div className="content">
                <div className="title-row">
                  <h3>{pkg.title}</h3>
                </div>
                <p className="description">{pkg.description}</p>
                <div className="details-grid">
                  <span className="detail-item">
                    <FaClock /> {pkg.duration}
                  </span>
                  <span className="detail-item">
                    <FaUsers /> {pkg.groupSize}
                  </span>
                  <span className="detail-item">
                    <FaMapMarkerAlt /> {pkg.location}
                  </span>
                </div>
                <div className="bottom-row">
                  <div className="price">
                    {pkg.price} <span>/ person</span>
                  </div>
                  <button className="book-btn">
                    Book Now <FaArrowRight />
                  </button>
                </div>
              </div>
            </PackageCard>
          );
        })}
      </PackagesGrid>

      {/* Call to Action */}
      <CTASection>
        <h2>Ready to Book Your <span>Dream Package</span>?</h2>
        <p>Contact us today and let us help you plan the perfect Sri Lankan adventure</p>
        <button>
          Contact Us <FaArrowRight />
        </button>
      </CTASection>
    </PackagesContainer>
  );
};

export default Packages;