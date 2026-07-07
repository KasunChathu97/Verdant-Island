import React from 'react';
import styled from 'styled-components';
import { 
  FaMapMarkerAlt, 
  FaCalendarAlt, 
  FaUsers,
  FaUmbrellaBeach,
  FaMountain,
  FaLeaf,
  FaPlane,
  FaStar,
  FaTree,
  FaCamera,
  FaClock,
  FaHeart,
  FaShareAlt
} from 'react-icons/fa';

// Images import කරන්න - මෙම images ඔබගේ src/assets/destinations/ folder එකේ තිබිය යුතුයි
import bentotaImage from '../assets/destinations/bentota-beach.jpg';
import ellaImage from '../assets/destinations/ella-rock.jpg';
import yalaImage from '../assets/destinations/yala-national-park.jpg';
import sigiriyaImage from '../assets/destinations/sigiriya-rock.jpg';
import kandyImage from '../assets/destinations/kandy-city.jpg';
import nuwaraImage from '../assets/destinations/nuwara-eliya.jpg';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 20px;
`;

// Hero Section with Logo Colors
const HeroSection = styled.div`
  position: relative;
  text-align: center;
  padding: 6rem 2rem;
  background: linear-gradient(135deg, 
    var(--primary-color) 0%, 
    var(--secondary-color) 50%,
    var(--accent-color) 100%
  );
  border-radius: 30px;
  color: var(--white);
  margin-bottom: 4rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  
  &::before {
    content: '🌴';
    position: absolute;
    top: -20px;
    right: -20px;
    font-size: 8rem;
    opacity: 0.1;
    transform: rotate(20deg);
  }
  
  &::after {
    content: '🌊';
    position: absolute;
    bottom: -30px;
    left: -20px;
    font-size: 10rem;
    opacity: 0.1;
    transform: rotate(-15deg);
  }
  
  h1 {
    font-size: 4rem;
    margin-bottom: 1rem;
    font-weight: 800;
    position: relative;
    z-index: 1;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
  }
  
  p {
    font-size: 1.3rem;
    max-width: 700px;
    margin: 0 auto 2rem;
    position: relative;
    z-index: 1;
    opacity: 0.95;
  }
  
  .hero-icons {
    display: flex;
    justify-content: center;
    gap: 2rem;
    font-size: 2rem;
    position: relative;
    z-index: 1;
    flex-wrap: wrap;
    
    span {
      background: rgba(255,255,255,0.2);
      padding: 0.8rem 1.5rem;
      border-radius: 50px;
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
      transition: all 0.3s ease;
      
      &:hover {
        background: rgba(255,255,255,0.3);
        transform: translateY(-3px);
      }
    }
  }
  
  @media (max-width: 768px) {
    h1 {
      font-size: 2.5rem;
    }
    
    .hero-icons {
      gap: 1rem;
      
      span {
        font-size: 0.8rem;
        padding: 0.5rem 1rem;
      }
    }
  }
`;

// Search Section
const SearchSection = styled.div`
  background: var(--white);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 5px 25px rgba(0,0,0,0.08);
  margin-bottom: 4rem;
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
    min-width: 200px;
    transition: all 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(255,107,53,0.1);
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
      background: var(--secondary-color);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,78,137,0.3);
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

// Features Grid
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const FeatureCard = styled.div`
  background: var(--white);
  padding: 2.5rem 2rem;
  text-align: center;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.4s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.12);
    border-color: var(--primary-color);
    
    &::before {
      opacity: 1;
    }
    
    svg {
      transform: scale(1.1) rotate(-5deg);
    }
  }
  
  .icon-wrapper {
    width: 80px;
    height: 80px;
    margin: 0 auto 1.5rem;
    background: linear-gradient(135deg, 
      rgba(255,107,53,0.1), 
      rgba(0,78,137,0.1)
    );
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }
  
  svg {
    font-size: 2.8rem;
    color: var(--primary-color);
    transition: all 0.3s ease;
  }
  
  h3 {
    margin-bottom: 0.8rem;
    color: var(--secondary-color);
    font-size: 1.4rem;
  }
  
  p {
    color: var(--text-dark);
    opacity: 0.8;
    line-height: 1.6;
  }
`;

// Popular Destinations Section with Images
const DestinationsSection = styled.div`
  margin: 4rem 0;
`;

const SectionTitle = styled.h2`
  text-align: center;
  color: var(--secondary-color);
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  
  span {
    color: var(--primary-color);
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: var(--text-dark);
  opacity: 0.7;
  margin-bottom: 3rem;
  font-size: 1.1rem;
`;

const DestinationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const DestinationCard = styled.div`
  background: var(--white);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0,0,0,0.06);
  transition: all 0.4s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.15);
    
    .image-container img {
      transform: scale(1.1);
    }
    
    .overlay {
      opacity: 1;
    }
  }
  
  .image-container {
    height: 250px;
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
    
    .destination-name {
      position: absolute;
      bottom: 1rem;
      left: 1rem;
      color: white;
      font-size: 1.2rem;
      font-weight: 600;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
      background: rgba(0,0,0,0.4);
      padding: 0.3rem 1rem;
      border-radius: 50px;
      backdrop-filter: blur(5px);
    }
    
    .location-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(255,255,255,0.9);
      padding: 0.3rem 0.8rem;
      border-radius: 50px;
      font-size: 0.8rem;
      color: var(--secondary-color);
      font-weight: 600;
      backdrop-filter: blur(5px);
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
      align-items: center;
      margin-bottom: 0.5rem;
      
      h3 {
        color: var(--secondary-color);
        font-size: 1.3rem;
      }
      
      .price {
        background: linear-gradient(135deg, 
          var(--primary-color), 
          var(--secondary-color)
        );
        color: white;
        padding: 0.3rem 0.8rem;
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 600;
      }
    }
    
    p {
      color: var(--text-dark);
      opacity: 0.7;
      font-size: 0.95rem;
      margin-bottom: 1rem;
      line-height: 1.6;
    }
    
    .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.5rem;
      
      .rating {
        display: flex;
        align-items: center;
        gap: 0.3rem;
        color: #FFD700;
        
        span {
          color: var(--text-dark);
          margin-left: 0.3rem;
          opacity: 0.7;
          font-size: 0.9rem;
        }
      }
      
      .duration {
        display: flex;
        align-items: center;
        gap: 0.3rem;
        color: var(--text-dark);
        opacity: 0.7;
        font-size: 0.9rem;
        
        svg {
          color: var(--primary-color);
        }
      }
    }
  }
`;

// Destination data with imported images
const destinations = [
  {
    id: 1,
    name: "Bentota Beach",
    description: "Beautiful golden beaches with water sports and luxury resorts",
    image: bentotaImage,
    icon: FaUmbrellaBeach,
    price: "$299",
    rating: 4.9,
    reviews: "2.3k",
    duration: "3 Days",
    location: "Southern Province"
  },
  {
    id: 2,
    name: "Ella Rock",
    description: "Stunning mountain views with scenic hiking trails through tea plantations",
    image: ellaImage,
    icon: FaMountain,
    price: "$249",
    rating: 4.8,
    reviews: "1.8k",
    duration: "2 Days",
    location: "Uva Province"
  },
  {
    id: 3,
    name: "Yala National Park",
    description: "Home to leopards, elephants, and diverse wildlife in their natural habitat",
    image: yalaImage,
    icon: FaTree,
    price: "$349",
    rating: 4.7,
    reviews: "1.5k",
    duration: "4 Days",
    location: "Southern Province"
  },
  {
    id: 4,
    name: "Sigiriya Rock Fortress",
    description: "Ancient rock fortress with stunning frescoes and panoramic views",
    image: sigiriyaImage,
    icon: FaCamera,
    price: "$199",
    rating: 4.9,
    reviews: "2.1k",
    duration: "2 Days",
    location: "Central Province"
  },
  {
    id: 5,
    name: "Kandy City",
    description: "Sacred city with Temple of the Tooth and beautiful cultural performances",
    image: kandyImage,
    icon: FaLeaf,
    price: "$279",
    rating: 4.6,
    reviews: "1.9k",
    duration: "3 Days",
    location: "Central Province"
  },
  {
    id: 6,
    name: "Nuwara Eliya",
    description: "Little England with lush tea gardens and cool mountain climate",
    image: nuwaraImage,
    icon: FaMountain,
    price: "$329",
    rating: 4.8,
    reviews: "1.6k",
    duration: "3 Days",
    location: "Central Province"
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
    rgba(255,107,53,0.05), 
    rgba(0,78,137,0.05)
  );
  border-radius: 30px;
  border: 2px solid rgba(255,107,53,0.1);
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

// Call to Action Section
const CTASection = styled.div`
  background: linear-gradient(135deg, 
    #F5C842 0%, 
    #F3B33D 30%,
    #4CAF50 70%,
    #2E7D32 100%
  );
  padding: 4rem 2rem;
  border-radius: 30px;
  text-align: center;
  color: black;
  margin-top: 4rem;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  p {
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto 2rem;
    opacity: 0.9;
  }
  
  button {
    background: white;
     color: #2E7D32;
    border: none;
    padding: 1rem 3rem;
    border-radius: 50px;
    font-size: 1.1rem;
    font-weight: 600;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
  }
`;

const Home = () => {
  return (
    <HomeContainer>
      {/* Hero Section */}
      <HeroSection>
        <h1>🌴 Explore the Beauty of Sri Lanka</h1>
        <p>Experience unforgettable journeys through paradise islands, ancient cities, and breathtaking landscapes</p>
        <div className="hero-icons">
          <span><FaUmbrellaBeach /> Beaches</span>
          <span><FaMountain /> Mountains</span>
          <span><FaLeaf /> Nature</span>
          <span><FaTree /> Wildlife</span>
        </div>
      </HeroSection>

      {/* Features Grid */}
      <FeaturesGrid>
        <FeatureCard>
          <div className="icon-wrapper">
            <FaMapMarkerAlt />
          </div>
          <h3>Exotic Locations</h3>
          <p>Discover hidden gems and popular destinations across Sri Lanka's diverse landscape</p>
        </FeatureCard>
        
        <FeatureCard>
          <div className="icon-wrapper">
            <FaCalendarAlt />
          </div>
          <h3>Flexible Tours</h3>
          <p>Choose from various packages tailored to your schedule and preferences</p>
        </FeatureCard>
        
        <FeatureCard>
          <div className="icon-wrapper">
            <FaUsers />
          </div>
          <h3>Expert Guides</h3>
          <p>Professional local guides to enhance your travel experience with insider knowledge</p>
        </FeatureCard>
      </FeaturesGrid>

      {/* Popular Destinations with Images */}
      <DestinationsSection>
        <SectionTitle>Popular <span>Destinations</span></SectionTitle>
        <SectionSubtitle>Discover the most beautiful places in Sri Lanka</SectionSubtitle>
        
        <DestinationGrid>
          {destinations.map((dest) => (
            <DestinationCard key={dest.id}>
              <div className="image-container">
                <img src={dest.image} alt={dest.name} />
                <span className="destination-name">{dest.name}</span>
                <span className="location-badge">{dest.location}</span>
              </div>
              <div className="overlay">
                <div className="actions">
                  <button><FaHeart /> Save</button>
                  <button><FaShareAlt /> Share</button>
                </div>
              </div>
              <div className="content">
                <div className="title-row">
                  <h3>{dest.name}</h3>
                  <span className="price">{dest.price}</span>
                </div>
                <p>{dest.description}</p>
                <div className="meta">
                  <div className="rating">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    <span>({dest.reviews} reviews)</span>
                  </div>
                  <div className="duration">
                    <FaClock />
                    {dest.duration}
                  </div>
                </div>
              </div>
            </DestinationCard>
          ))}
        </DestinationGrid>
      </DestinationsSection>


      {/* Call to Action */}
      <CTASection>
        <h2>Ready for Your Next Adventure?</h2>
        <p>Book your dream tour today and experience the beauty of Sri Lanka with our expert guides</p>
        <button>Book Now</button>
      </CTASection>
    </HomeContainer>
  );
};

export default Home;