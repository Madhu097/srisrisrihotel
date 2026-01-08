import './Contact.css';

const Contact = () => {
    const contactInfo = [
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
            ),
            label: 'Phone',
            value: '090327 21111',
            link: 'tel:09032721111'
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                </svg>
            ),
            label: 'Website',
            value: 'srisrisrihotel.com',
            link: 'https://srisrisrihotel.com'
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
            ),
            label: 'Check-in',
            value: '12:00 PM',
            link: null
        },
        {
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
            ),
            label: 'Check-out',
            value: '12:00 PM',
            link: null
        },
    ];

    const scrollToBooking = () => {
        const element = document.querySelector('#booking');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="contact" className="section contact">
            <div className="contact-background">
                <div className="contact-overlay"></div>
            </div>

            <div className="container">
                <div className="contact-content scroll-reveal">
                    <div className="contact-header">
                        <h2 className="section-title" style={{ color: 'var(--color-white)' }}>
                            Contact Us
                        </h2>
                        <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            Get in touch with us for bookings and inquiries
                        </p>
                    </div>

                    <div className="contact-grid">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="contact-card">
                                <div className="contact-icon">{info.icon}</div>
                                <div className="contact-details">
                                    <span className="contact-label">{info.label}</span>
                                    {info.link ? (
                                        <a href={info.link} className="contact-value">
                                            {info.value}
                                        </a>
                                    ) : (
                                        <span className="contact-value">{info.value}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="contact-cta">
                        <h3>Ready to Book Your Stay?</h3>
                        <p>
                            Book directly with Sri Sri Sri Hotel and enjoy exclusive discounts with a comfortable,
                            hassle-free stay in Khammam.
                        </p>
                        <button className="btn btn-primary btn-lg" onClick={scrollToBooking}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            Book Now & Save
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
