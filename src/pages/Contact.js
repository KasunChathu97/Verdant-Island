import React, { useState } from 'react';
import styled from 'styled-components';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaArrowRight,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPaperPlane,
  FaUser,
  FaComment,
  FaCheckCircle,
  FaSpinner
} from 'react-icons/fa';

const ContactContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 20px;
`;

// Hero Section
const HeroSection = styled.div`
  position: relative;
  text-align: center;
  padding: 4rem 2rem;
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
    content: '📞';
    position: absolute;
    top: -30px;
    right: -20px;
    font-size: 8rem;
    opacity: 0.08;
    transform: rotate(20deg);
  }
  
  &::after {
    content: '💬';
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

// Contact Grid
const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Contact Info Section
const ContactInfo = styled.div`
  background: var(--white);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
`;

const InfoTitle = styled.h2`
  color: var(--primary-color);
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  
  span {
    color: var(--accent-color);
  }
`;

const InfoSubtitle = styled.p`
  color: var(--text-dark);
  opacity: 0.7;
  margin-bottom: 2rem;
  font-size: 1rem;
`;

const ContactInfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  background: #fafafa;
  
  &:hover {
    background: linear-gradient(135deg, 
      rgba(46, 125, 50, 0.05), 
      rgba(245, 200, 66, 0.05)
    );
    transform: translateX(5px);
  }
  
  .icon-wrapper {
    min-width: 50px;
    height: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.3rem;
  }
  
  .content {
    flex: 1;
    
    h4 {
      color: var(--primary-color);
      margin-bottom: 0.2rem;
      font-size: 1rem;
    }
    
    p {
      color: var(--text-dark);
      opacity: 0.7;
      font-size: 0.9rem;
      margin: 0;
      line-height: 1.5;
    }
  }
`;

// Social Links
const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(0,0,0,0.05);
  
  a {
    width: 45px;
    height: 45px;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.2rem;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(46, 125, 50, 0.3);
    }
  }
`;

// Contact Form
const ContactForm = styled.form`
  background: var(--white);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
`;

const FormTitle = styled.h2`
  color: var(--primary-color);
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  
  span {
    color: var(--accent-color);
  }
`;

const FormSubtitle = styled.p`
  color: var(--text-dark);
  opacity: 0.7;
  margin-bottom: 2rem;
  font-size: 1rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: var(--primary-color);
  font-weight: 600;
  font-size: 0.95rem;
  
  .required {
    color: #e74c3c;
    margin-left: 0.2rem;
  }
`;

const InputWrapper = styled.div`
  position: relative;
  
  .input-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--primary-color);
    opacity: 0.4;
    font-size: 1rem;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem 0.9rem 2.8rem;
  border: 2px solid #e8e8e8;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #fafafa;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    background: white;
    box-shadow: 0 0 0 3px rgba(46, 125, 50, 0.08);
  }
  
  &:hover {
    border-color: var(--secondary-color);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.9rem 1rem 0.9rem 2.8rem;
  border: 2px solid #e8e8e8;
  border-radius: 12px;
  font-size: 1rem;
  min-height: 130px;
  resize: vertical;
  transition: all 0.3s ease;
  background: #fafafa;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: var(--primary-color);
    background: white;
    box-shadow: 0 0 0 3px rgba(46, 125, 50, 0.08);
  }
  
  &:hover {
    border-color: var(--secondary-color);
  }
`;

const TextareaWrapper = styled.div`
  position: relative;
  
  .input-icon {
    position: absolute;
    left: 1rem;
    top: 1rem;
    color: var(--primary-color);
    opacity: 0.4;
    font-size: 1rem;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 600;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(46, 125, 50, 0.3);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  
  svg {
    transition: transform 0.3s ease;
  }
  
  &:hover:not(:disabled) svg {
    transform: translateX(5px);
  }
`;

// Map Section
const MapSection = styled.div`
  margin: 4rem 0;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 25px rgba(0,0,0,0.08);
  
  iframe {
    width: 100%;
    height: 400px;
    border: none;
    display: block;
  }
  
  @media (max-width: 768px) {
    iframe {
      height: 300px;
    }
  }
`;

const MapOverlay = styled.div`
  position: relative;
  
  .map-label {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(255,255,255,0.95);
    padding: 1rem 2rem;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    gap: 1rem;
    backdrop-filter: blur(10px);
    
    svg {
      color: var(--primary-color);
      font-size: 1.5rem;
    }
    
    .text {
      text-align: left;
      
      h4 {
        color: var(--primary-color);
        margin: 0;
        font-size: 1rem;
      }
      
      p {
        color: var(--text-dark);
        opacity: 0.7;
        margin: 0;
        font-size: 0.85rem;
      }
    }
  }
  
  @media (max-width: 768px) {
    .map-label {
      padding: 0.8rem 1.2rem;
      bottom: 1rem;
      
      svg {
        font-size: 1.2rem;
      }
      
      .text {
        h4 {
          font-size: 0.85rem;
        }
        
        p {
          font-size: 0.75rem;
        }
      }
    }
  }
`;

// Success Message
const SuccessMessage = styled.div`
  background: linear-gradient(135deg, 
    rgba(46, 125, 50, 0.05), 
    rgba(245, 200, 66, 0.05)
  );
  border: 2px solid var(--primary-color);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  margin-top: 1rem;
  
  svg {
    font-size: 3rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
  }
  
  h3 {
    color: var(--primary-color);
    margin-bottom: 0.3rem;
  }
  
  p {
    color: var(--text-dark);
    opacity: 0.7;
    margin: 0;
  }
`;

// Spinner Animation
const Spinner = styled(FaSpinner)`
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <ContactContainer>
      {/* Hero Section */}
      <HeroSection>
        <h1>📬 Get in Touch</h1>
        <p>
          Have questions about our tours? Need help planning your trip? 
          We're here to help! Reach out to us and we'll get back to you as soon as possible.
        </p>
        <div className="hero-badges">
          <span><FaClock /> 24/7 Support</span>
          <span><FaEnvelope /> Quick Response</span>
          <span><FaCheckCircle /> 100% Satisfaction</span>
        </div>
      </HeroSection>

      {/* Contact Grid */}
      <ContactGrid>
        {/* Contact Info */}
        <ContactInfo>
          <InfoTitle>
            Get in <span>Touch</span>
          </InfoTitle>
          <InfoSubtitle>
            We'd love to hear from you! Reach out through any of these channels.
          </InfoSubtitle>
          
          <ContactInfoItem>
            <div className="icon-wrapper">
              <FaPhone />
            </div>
            <div className="content">
              <h4>Phone</h4>
              <p>+94 77 123 4567</p>
              <p>+94 11 234 5678</p>
            </div>
          </ContactInfoItem>
          
          <ContactInfoItem>
            <div className="icon-wrapper">
              <FaEnvelope />
            </div>
            <div className="content">
              <h4>Email</h4>
              <p>info@travel-lanka.com</p>
              <p>support@travel-lanka.com</p>
            </div>
          </ContactInfoItem>
          
          <ContactInfoItem>
            <div className="icon-wrapper">
              <FaMapMarkerAlt />
            </div>
            <div className="content">
              <h4>Address</h4>
              <p>No. 123, Galle Road,</p>
              <p>Colombo 03, Sri Lanka</p>
            </div>
          </ContactInfoItem>
          
          <ContactInfoItem>
            <div className="icon-wrapper">
              <FaClock />
            </div>
            <div className="content">
              <h4>Working Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 9:00 AM - 2:00 PM</p>
            </div>
          </ContactInfoItem>
          
          <SocialLinks>
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </SocialLinks>
        </ContactInfo>
        
        {/* Contact Form */}
        <ContactForm onSubmit={handleSubmit}>
          <FormTitle>
            Send a <span>Message</span>
          </FormTitle>
          <FormSubtitle>
            Fill in the form below and we'll get back to you within 24 hours.
          </FormSubtitle>
          
          <FormGroup>
            <Label>
              Full Name <span className="required">*</span>
            </Label>
            <InputWrapper>
              <FaUser className="input-icon" />
              <Input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>
          
          <FormGroup>
            <Label>
              Email Address <span className="required">*</span>
            </Label>
            <InputWrapper>
              <FaEnvelope className="input-icon" />
              <Input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </InputWrapper>
          </FormGroup>
          
          <FormGroup>
            <Label>Phone Number</Label>
            <InputWrapper>
              <FaPhone className="input-icon" />
              <Input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </InputWrapper>
          </FormGroup>
          
          <FormGroup>
            <Label>
              Message <span className="required">*</span>
            </Label>
            <TextareaWrapper>
              <FaComment className="input-icon" />
              <Textarea
                name="message"
                placeholder="Tell us about your travel plans..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </TextareaWrapper>
          </FormGroup>
          
          {isSuccess && (
            <SuccessMessage>
              <FaCheckCircle />
              <h3>Thank You!</h3>
              <p>Your message has been sent successfully. We'll get back to you soon!</p>
            </SuccessMessage>
          )}
          
          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner />
                Sending...
              </>
            ) : (
              <>
                Send Message <FaPaperPlane />
              </>
            )}
          </SubmitButton>
        </ContactForm>
      </ContactGrid>

      {/* Google Map */}
      <MapSection>
        <MapOverlay>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.81536308037!2d79.82547019238279!3d6.921838361199138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x30d6fe5e8cbb4c4!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            title="Our Location"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-label">
            <FaMapMarkerAlt />
            <div className="text">
              <h4>Travel Lanka</h4>
              <p>No. 123, Galle Road, Colombo 03</p>
            </div>
          </div>
        </MapOverlay>
      </MapSection>
    </ContactContainer>
  );
};

export default Contact;