import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="about-content scroll-reveal">
                    <div className="about-text">
                        <h2 className="section-title">About Sri Sri Sri Hotel</h2>
                        <p className="section-subtitle">
                            Your Trusted Partner for Comfortable Stays in Khammam
                        </p>
                        <p>
                            Sri Sri Sri Hotel is a well-established 3-star property in Khammam, offering a perfect
                            balance of comfort, convenience, and professional hospitality. Located close to major
                            transport hubs and city landmarks, the hotel caters to business travelers, families, and
                            tourists alike.
                        </p>
                        <p>
                            With spacious rooms, courteous staff, and essential amenities, Sri Sri Sri Hotel ensures
                            a pleasant and dependable stay experience. Whether you're here for business or leisure,
                            we provide the perfect home away from home.
                        </p>

                        <div className="about-features">
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        <polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h4>Prime Location</h4>
                                    <p>Close to railway station, bus stand, and city attractions</p>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h4>Professional Service</h4>
                                    <p>Courteous staff dedicated to your comfort</p>
                                </div>
                            </div>

                            <div className="feature-item">
                                <div className="feature-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <h4>Trusted Quality</h4>
                                    <p>3-star comfort with 4.1 rating from 3,190+ guests</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="about-image">
                        <div className="image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80"
                                alt="Hotel Reception and Staff"
                                className="about-img"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
