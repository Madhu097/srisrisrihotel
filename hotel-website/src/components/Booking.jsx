import { useState } from 'react';
import './Booking.css';

const Booking = () => {
    const [formData, setFormData] = useState({
        checkIn: '',
        checkOut: '',
        guests: '2'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Redirect to booking page or handle booking logic
        window.open('https://srisrisrihotel.com', '_blank');
    };

    const benefits = [
        { icon: '💰', text: 'Best Price Guarantee' },
        { icon: '🔖', text: 'Website-Only Discount' },
        { icon: '🛎️', text: 'Priority Room Allocation' },
        { icon: '⚡', text: 'Faster Check-in Support' },
        { icon: '📞', text: 'Direct Hotel Assistance' },
    ];

    return (
        <section id="booking" className="section booking">
            <div className="booking-background">
                <div className="booking-overlay"></div>
            </div>

            <div className="container">
                <div className="booking-content scroll-reveal">
                    <div className="booking-header">
                        <h2 className="section-title" style={{ color: 'var(--color-white)' }}>
                            Book Direct & Save More
                        </h2>
                        <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            Get exclusive discounts when you book directly through our official website
                        </p>
                    </div>

                    <div className="booking-main">
                        <div className="booking-form-wrapper">
                            <div className="booking-form-header">
                                <h3>Check Availability</h3>
                                <div className="discount-badge">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                    </svg>
                                    Special Discount Available
                                </div>
                            </div>

                            <form className="booking-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="checkIn">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        Check-in Date
                                    </label>
                                    <input
                                        type="date"
                                        id="checkIn"
                                        name="checkIn"
                                        value={formData.checkIn}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="checkOut">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        Check-out Date
                                    </label>
                                    <input
                                        type="date"
                                        id="checkOut"
                                        name="checkOut"
                                        value={formData.checkOut}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="guests">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                        Number of Guests
                                    </label>
                                    <select
                                        id="guests"
                                        name="guests"
                                        value={formData.guests}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="1">1 Guest</option>
                                        <option value="2">2 Guests</option>
                                        <option value="3">3 Guests</option>
                                        <option value="4">4 Guests</option>
                                        <option value="5+">5+ Guests</option>
                                    </select>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg btn-submit">
                                    Check Availability (Best Price)
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </button>
                            </form>

                            <div className="booking-alternatives">
                                <p>Or book through:</p>
                                <div className="ota-buttons">
                                    <a href="https://www.makemytrip.com" target="_blank" rel="noopener noreferrer" className="ota-btn">
                                        MakeMyTrip
                                    </a>
                                    <a href="https://www.booking.com" target="_blank" rel="noopener noreferrer" className="ota-btn">
                                        Booking.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="booking-benefits">
                            <h3>Direct Booking Benefits</h3>
                            <div className="benefits-list">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="benefit-item">
                                        <span className="benefit-icon">{benefit.icon}</span>
                                        <span className="benefit-text">{benefit.text}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="booking-note">
                                <p>
                                    <strong>Skip third-party fees</strong> — book direct for better prices and better rooms.
                                    Direct booking means better value and personalized service.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Booking;
