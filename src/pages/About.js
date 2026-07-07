import React from 'react';
import styled from 'styled-components';
import { 
  FaLeaf, 
  FaTree, 
  FaUsers, 
  FaStar, 
  FaMapMarkerAlt,
  FaClock,
  FaAward,
  FaGlobe,
  FaHeart,
  FaShieldAlt,
  FaHands,
  FaSun,
  FaSeedling,
  FaGem,
  FaPalette,
  FaCamera,
  FaMountain,
  FaUmbrellaBeach
} from 'react-icons/fa';

const AboutContainer = styled.div`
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
  color: white;
  margin-bottom: 4rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  
  &::before {
    content: '🌿';
    position: absolute;
    top: -30px;
    right: -30px;
    font-size: 10rem;
    opacity: 0.1;
    transform: rotate(20deg);
  }
  
  &::after {
    content: '🌺';
    position: absolute;
    bottom: -40px;
    left: -20px;
    font-size: 12rem;
    opacity: 0.08;
    transform: rotate(-15deg);
  }
  
  h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    font-weight: 800;
    position: relative;
    z-index: 1;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
  }
  
  p {
    font-size: 1.2rem;
    max-width: 700px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
    opacity: 0.95;
    line-height: 1.8;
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
      
      svg {
        color: #F5C842;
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

// Main Content Section
const AboutSection = styled.div`
  background: var(--white);
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  color: #2E7D32;
  margin-bottom: 1rem;
  font-size: 2.2rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, #F5C842, #4CAF50);
    border-radius: 2px;
  }
  
  span {
    color: #F5C842;
  }
`;

const Paragraph = styled.p`
  line-height: 1.9;
  margin-bottom: 1.2rem;
  color: #333;
  font-size: 1.05rem;
  
  .highlight {
    color: #F5C842;
    font-weight: 600;
  }
  
  .highlight-green {
    color: #2E7D32;
    font-weight: 600;
  }
`;

// Stats Grid
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 3rem 0;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(245, 200, 66, 0.08), 
    rgba(76, 175, 80, 0.08)
  );
  padding: 1.8rem;
  text-align: center;
  border-radius: 15px;
  border: 2px solid rgba(245, 200, 66, 0.15);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: #F5C842;
    box-shadow: 0 10px 30px rgba(245, 200, 66, 0.15);
  }
  
  .number {
    font-size: 2.8rem;
    font-weight: 800;
    background: linear-gradient(135deg, #F5C842, #4CAF50);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .label {
    color: #555;
    font-size: 0.95rem;
    margin-top: 0.3rem;
  }
`;

// Features Grid
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
`;

const FeatureItem = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: #fafafa;
  border-radius: 15px;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  
  &:hover {
    background: linear-gradient(135deg, 
      rgba(245, 200, 66, 0.05), 
      rgba(76, 175, 80, 0.05)
    );
    border-left-color: #F5C842;
    transform: translateX(5px);
  }
  
  .icon-wrapper {
    min-width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #F5C842, #4CAF50);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
  }
  
  .content {
    h4 {
      color: #2E7D32;
      margin-bottom: 0.3rem;
      font-size: 1.1rem;
    }
    
    p {
      color: #666;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0;
    }
  }
`;

// Mission Vision Grid
const MissionVisionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin: 2rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MissionCard = styled.div`
  padding: 2rem;
  border-radius: 15px;
  background: linear-gradient(135deg, 
    rgba(245, 200, 66, 0.05), 
    rgba(76, 175, 80, 0.05)
  );
  border: 2px solid rgba(245, 200, 66, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #F5C842;
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #F5C842;
  }
  
  h3 {
    color: #2E7D32;
    margin-bottom: 0.8rem;
    font-size: 1.4rem;
  }
  
  p {
    color: #555;
    line-height: 1.8;
  }
`;

// Values Section
const ValuesSection = styled.div`
  margin: 2rem 0;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const ValueCard = styled.div`
  text-align: center;
  padding: 2rem 1rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  
  &:hover {
    border-color: #F5C842;
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(245, 200, 66, 0.15);
  }
  
  .icon {
    font-size: 2.5rem;
    color: #F5C842;
    margin-bottom: 0.8rem;
  }
  
  h4 {
    color: #2E7D32;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }
  
  p {
    color: #666;
    font-size: 0.9rem;
    line-height: 1.6;
    margin: 0;
  }
`;

// Team Section
const TeamSection = styled.div`
  margin-top: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, 
    rgba(245, 200, 66, 0.03), 
    rgba(76, 175, 80, 0.03)
  );
  border-radius: 20px;
  border: 2px solid rgba(245, 200, 66, 0.08);
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
`;

const TeamMember = styled.div`
  text-align: center;
  
  .avatar {
    width: 80px;
    height: 80px;
    margin: 0 auto 1rem;
    background: linear-gradient(135deg, #F5C842, #4CAF50);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    color: white;
  }
  
  h4 {
    color: #2E7D32;
    margin-bottom: 0.2rem;
  }
  
  p {
    color: #888;
    font-size: 0.9rem;
    margin: 0;
  }
  
  .role-badge {
    display: inline-block;
    background: #F5C842;
    color: white;
    padding: 0.2rem 1rem;
    border-radius: 50px;
    font-size: 0.75rem;
    margin-top: 0.3rem;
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

const About = () => {
  return (
    <AboutContainer>
      {/* Hero Section */}
      <HeroSection>
        <h1>About Travel Lanka</h1>
        <p>
          Your premier travel partner for exploring the beautiful island of Sri Lanka. 
          With years of experience in the tourism industry, we create unforgettable 
          travel experiences for our customers.
        </p>
        <div className="hero-badges">
          <span><FaAward /> Award Winning</span>
          <span><FaGlobe /> Global Network</span>
          <span><FaHands /> 100% Trusted</span>
        </div>
      </HeroSection>

      {/* Stats */}
      <StatsGrid>
        <StatCard>
          <div className="number">500+</div>
          <div className="label">Happy Travelers</div>
        </StatCard>
        <StatCard>
          <div className="number">50+</div>
          <div className="label">Destinations</div>
        </StatCard>
        <StatCard>
          <div className="number">4.9★</div>
          <div className="label">Average Rating</div>
        </StatCard>
        <StatCard>
          <div className="number">10+</div>
          <div className="label">Expert Guides</div>
        </StatCard>
      </StatsGrid>

      {/* Main About Section */}
      <AboutSection>
        <SectionTitle>Who <span>We Are</span></SectionTitle>
        <Paragraph>
          Welcome to <span className="highlight">Travel Lanka</span>, your premier travel partner for exploring the 
          beautiful island of Sri Lanka. With years of experience in the tourism 
          industry, we pride ourselves on creating <span className="highlight-green">unforgettable travel experiences</span> 
          for our customers from around the world.
        </Paragraph>
        <Paragraph>
          Our team of dedicated professionals is passionate about showcasing the 
          <span className="highlight"> rich culture</span>, <span className="highlight-green">heritage</span>, and 
          <span className="highlight"> natural beauty</span> of Sri Lanka to every traveler who visits our paradise island.
        </Paragraph>
      </AboutSection>

      {/* Mission & Vision */}
      <MissionVisionGrid>
        <MissionCard>
          <div className="icon"><FaLeaf /></div>
          <h3>Our Mission</h3>
          <p>
            To provide authentic and memorable travel experiences that showcase the 
            rich culture, heritage, and natural beauty of Sri Lanka while ensuring 
            customer satisfaction and sustainable tourism practices.
          </p>
        </MissionCard>
        <MissionCard>
          <div className="icon"><FaGem /></div>
          <h3>Our Vision</h3>
          <p>
            To become Sri Lanka's most trusted and innovative travel company, 
            recognized for excellence in creating unique, sustainable, and 
            transformative travel experiences that connect people with nature and culture.
          </p>
        </MissionCard>
      </MissionVisionGrid>

      {/* Why Choose Us */}
      <AboutSection>
        <SectionTitle>Why <span>Choose Us</span></SectionTitle>
        <Paragraph>
          We understand that every traveler is unique, and we strive to make your 
          journey truly special with our personalized approach and attention to detail.
        </Paragraph>

        <FeaturesGrid>
          <FeatureItem>
            <div className="icon-wrapper"><FaUsers /></div>
            <div className="content">
              <h4>Expert Local Guides</h4>
              <p>Professional guides with extensive knowledge and passion for sharing Sri Lanka's secrets</p>
            </div>
          </FeatureItem>
          <FeatureItem>
            <div className="icon-wrapper"><FaPalette /></div>
            <div className="content">
              <h4>Customized Tour Packages</h4>
              <p>Tailored experiences that match your preferences, interests, and schedule</p>
            </div>
          </FeatureItem>
          <FeatureItem>
            <div className="icon-wrapper"><FaStar /></div>
            <div className="content">
              <h4>Competitive Prices</h4>
              <p>High-quality experiences at affordable prices without compromising on quality</p>
            </div>
          </FeatureItem>
          <FeatureItem>
            <div className="icon-wrapper"><FaClock /></div>
            <div className="content">
              <h4>24/7 Customer Support</h4>
              <p>Round-the-clock assistance during your journey for peace of mind</p>
            </div>
          </FeatureItem>
          <FeatureItem>
            <div className="icon-wrapper"><FaShieldAlt /></div>
            <div className="content">
              <h4>Sustainable Tourism</h4>
              <p>Commitment to responsible and eco-friendly tourism practices</p>
            </div>
          </FeatureItem>
          <FeatureItem>
            <div className="icon-wrapper"><FaHeart /></div>
            <div className="content">
              <h4>Authentic Experiences</h4>
              <p>Real connections with local culture, traditions, and communities</p>
            </div>
          </FeatureItem>
        </FeaturesGrid>
      </AboutSection>

      {/* Core Values */}
      <ValuesSection>
        <SectionTitle>Our <span>Core Values</span></SectionTitle>
        <ValuesGrid>
          <ValueCard>
            <div className="icon"><FaSun /></div>
            <h4>Passion</h4>
            <p>We are passionate about sharing the beauty of Sri Lanka</p>
          </ValueCard>
          <ValueCard>
            <div className="icon"><FaLeaf /></div>
            <h4>Authenticity</h4>
            <p>Genuine experiences that connect travelers with local culture</p>
          </ValueCard>
          <ValueCard>
            <div className="icon"><FaTree /></div>
            <h4>Sustainability</h4>
            <p>Protecting our environment and supporting local communities</p>
          </ValueCard>
          <ValueCard>
            <div className="icon"><FaSeedling /></div>
            <h4>Excellence</h4>
            <p>Striving for the highest quality in every experience we create</p>
          </ValueCard>
        </ValuesGrid>
      </ValuesSection>

      {/* Team Section */}
      <TeamSection>
        <SectionTitle>Meet Our <span>Team</span></SectionTitle>
        <Paragraph style={{ marginBottom: '0' }}>
          Our dedicated team of professionals is here to make your Sri Lankan adventure truly memorable.
        </Paragraph>
        <TeamGrid>
          <TeamMember>
            <div className="avatar"><FaUsers /></div>
            <h4>Chamara Perera</h4>
            <p>Founder & CEO</p>
            <span className="role-badge">10+ Years</span>
          </TeamMember>
          <TeamMember>
            <div className="avatar"><FaGlobe /></div>
            <h4>Nimal Fernando</h4>
            <p>Head Guide</p>
            <span className="role-badge">8+ Years</span>
          </TeamMember>
          <TeamMember>
            <div className="avatar"><FaMapMarkerAlt /></div>
            <h4>Kumari Silva</h4>
            <p>Tour Coordinator</p>
            <span className="role-badge">6+ Years</span>
          </TeamMember>
          <TeamMember>
            <div className="avatar"><FaHeart /></div>
            <h4>Nuwan Wickrama</h4>
            <p>Customer Experience</p>
            <span className="role-badge">5+ Years</span>
          </TeamMember>
        </TeamGrid>
      </TeamSection>

      {/* Call to Action */}
      <CTASection>
        <h2>Ready to Explore Sri Lanka?</h2>
        <p>Join us for an unforgettable journey through the pearl of the Indian Ocean</p>
        <button>Plan Your Trip Now</button>
      </CTASection>
    </AboutContainer>
  );
};

export default About;