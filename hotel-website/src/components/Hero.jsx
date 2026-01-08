import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: "Sri Sri Sri Hotel",
            subtitle: "Comfortable Stay. Trusted Hospitality in Khammam.",
            description: "Enjoy a relaxing stay with clean rooms, modern amenities, and warm hospitality at Sri Sri Sri Hotel — a trusted 3-star hotel in Khammam.",
        }
    ];

    const scrollToBooking = () => {
        const element = document.querySelector('#booking');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const scrollToContact = () => {
        const element = document.querySelector('#contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="hero">
            <div className="hero-background">
                <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80"
                    alt="Sri Sri Sri Hotel Exterior"
                    className="hero-bg-img"
                    fetchPriority="high"
                />
                <div className="hero-overlay"></div>
                <div className="hero-pattern"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge fade-in">
                        <span className="badge">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            3-Star Hotel in Khammam
                        </span>
                    </div>

                    <h1 className="hero-title slide-up">
                        {slides[currentSlide].title}
                    </h1>

                    <p className="hero-subtitle slide-up" style={{ animationDelay: '0.1s' }}>
                        {slides[currentSlide].subtitle}
                    </p>

                    <p className="hero-description slide-up" style={{ animationDelay: '0.2s' }}>
                        {slides[currentSlide].description}
                    </p>

                    <div className="hero-cta slide-up" style={{ animationDelay: '0.3s' }}>
                        <button className="btn btn-primary btn-lg" onClick={scrollToBooking}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            Book Direct & Save
                        </button>
                        <button className="btn btn-outline btn-lg" onClick={scrollToContact}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            Get Directions
                        </button>
                    </div>

                    <div className="hero-highlight slide-up" style={{ animationDelay: '0.4s' }}>
                        <div className="highlight-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                            <span>💰 Website Exclusive Discount Available</span>
                        </div>
                    </div>
                </div>

                <div className="hero-stats slide-up" style={{ animationDelay: '0.5s' }}>
                    <div className="stat-item">
                        <div className="stat-value">4.1</div>
                        <div className="stat-label">Google Rating</div>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <div className="stat-value">3,190+</div>
                        <div className="stat-label">Reviews</div>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <div className="stat-value">24/7</div>
                        <div className="stat-label">Service</div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="scroll-mouse">
                    <div className="scroll-wheel"></div>
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
