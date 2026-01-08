import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Rooms', href: '#rooms' },
        { name: 'Dining', href: '#dining' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-column">
                            <div className="footer-logo">
                                <img src="/logo.jpg" alt="Sri Sri Sri Hotel" />
                                <div className="footer-logo-text">
                                    <span className="footer-logo-name">Sri Sri Sri Hotel</span>
                                    <span className="footer-logo-tagline">శ్రీ శ్రీ శ్రీ హోటల్</span>
                                </div>
                            </div>
                            <p className="footer-description">
                                A trusted 3-star hotel in Khammam offering comfortable stays with professional
                                hospitality and modern amenities.
                            </p>
                            <div className="footer-rating">
                                <div className="rating-stars">
                                    ⭐⭐⭐⭐
                                </div>
                                <span>4.1/5 from 3,190+ reviews</span>
                            </div>
                        </div>

                        <div className="footer-column">
                            <h4>Quick Links</h4>
                            <ul className="footer-links">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href} onClick={(e) => scrollToSection(e, link.href)}>
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Contact Info</h4>
                            <ul className="footer-contact">
                                <li>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    <span>Vijaynagar Colony 2, Raparthi Nagar, Khammam, Telangana – 507002</span>
                                </li>
                                <li>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    <a href="tel:09032721111">090327 21111</a>
                                </li>
                                <li>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="2" y1="12" x2="22" y2="12" />
                                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                    </svg>
                                    <a href="https://srisrisrihotel.com" target="_blank" rel="noopener noreferrer">
                                        srisrisrihotel.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Check-in / Check-out</h4>
                            <ul className="footer-timings">
                                <li>
                                    <span className="timing-label">Check-in:</span>
                                    <span className="timing-value">12:00 PM</span>
                                </li>
                                <li>
                                    <span className="timing-label">Check-out:</span>
                                    <span className="timing-value">12:00 PM</span>
                                </li>
                            </ul>
                            <div className="footer-cta">
                                <a href="#booking" className="btn btn-primary" onClick={(e) => scrollToSection(e, '#booking')}>
                                    Book Direct & Save
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {currentYear} Sri Sri Sri Hotel. All rights reserved.</p>
                        <p className="footer-credit">
                            Designed with ❤️ for exceptional hospitality
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
