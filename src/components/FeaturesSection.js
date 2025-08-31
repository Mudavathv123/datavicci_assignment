import React from 'react';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Innovation First',
      description: 'Cutting-edge solutions that drive progress and efficiency through advanced technology and creative problem-solving approaches.',
      benefits: ['AI-Powered Analytics', 'Real-time Monitoring', 'Predictive Insights']
    },
    {
      icon: '🤝',
      title: 'Community Collaboration',
      description: 'Working together with communities to achieve shared goals through inclusive partnerships and sustainable development practices.',
      benefits: ['Local Partnerships', 'Stakeholder Engagement', 'Capacity Building']
    },
    {
      icon: '🌱',
      title: 'Sustainable Development',
      description: 'Building a future that respects our environment and resources while ensuring long-term economic and social benefits.',
      benefits: ['Green Technology', 'Resource Optimization', 'Carbon Reduction']
    },
    {
      icon: '💡',
      title: 'Excellence & Quality',
      description: 'Commitment to quality and continuous improvement in all we do, maintaining the highest standards of service delivery.',
      benefits: ['Quality Assurance', 'Continuous Learning', 'Best Practices']
    }
  ];

  return (
    <section className="features-section" id="services">
      <div className="features-container">
        <div className="features-header">
          <div className="section-badge">
            <span>✨</span>
            <span>Our Services</span>
          </div>
          <h2 className="features-title">Core Capabilities That Drive Success</h2>
          <p className="features-subtitle">
            Discover what makes NZHC UMF MGO the right choice for your community. 
            Our comprehensive approach combines innovation, collaboration, and sustainability.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">{feature.icon}</div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-benefits">
                <h4>Key Benefits:</h4>
                <ul>
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex}>
                      <span className="benefit-icon">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="feature-action">
                <button className="feature-btn">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
