import './Reviews.css';

const Reviews = () => {
    const reviews = [
        {
            id: 1,
            name: 'Rajesh Kumar',
            rating: 5,
            date: '2 weeks ago',
            text: 'Excellent stay! The rooms were clean and neat. Staff was very supportive and helpful. Great location near the railway station.',
            verified: true
        },
        {
            id: 2,
            name: 'Priya Sharma',
            rating: 4,
            date: '1 month ago',
            text: 'Good hotel with all basic amenities. The parking facility was very convenient. Food quality was also good.',
            verified: true
        },
        {
            id: 3,
            name: 'Venkat Reddy',
            rating: 5,
            date: '3 weeks ago',
            text: 'Prime location and comfortable rooms. The staff went above and beyond to make our stay pleasant. Highly recommended!',
            verified: true
        },
        {
            id: 4,
            name: 'Anjali Patel',
            rating: 4,
            date: '2 months ago',
            text: 'Clean rooms, good service, and convenient location. Perfect for both business and leisure travelers.',
            verified: true
        },
    ];

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <svg
                key={index}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={index < rating ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
            >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
        ));
    };

    return (
        <section id="reviews" className="section reviews">
            <div className="container">
                <h2 className="section-title scroll-reveal">What Our Guests Say 🌟</h2>
                <p className="section-subtitle scroll-reveal">
                    Real experiences from our valued guests
                </p>

                <div className="reviews-stats scroll-reveal">
                    <div className="stat-card">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-content">
                            <div className="stat-number">4.1/5</div>
                            <div className="stat-label">Google Rating</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">📝</div>
                        <div className="stat-content">
                            <div className="stat-number">3,190+</div>
                            <div className="stat-label">Google Reviews</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-content">
                            <div className="stat-number">3.9/5</div>
                            <div className="stat-label">MakeMyTrip</div>
                        </div>
                    </div>
                </div>

                <div className="reviews-grid">
                    {reviews.map((review, index) => (
                        <div
                            key={review.id}
                            className="review-card scroll-reveal"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="review-header">
                                <div className="reviewer-info">
                                    <div className="reviewer-avatar">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div className="reviewer-details">
                                        <h4>{review.name}</h4>
                                        <span className="review-date">{review.date}</span>
                                    </div>
                                </div>
                                {review.verified && (
                                    <div className="verified-badge">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Verified
                                    </div>
                                )}
                            </div>

                            <div className="review-rating">
                                {renderStars(review.rating)}
                            </div>

                            <p className="review-text">{review.text}</p>

                            <div className="review-source">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                </svg>
                                Google Review
                            </div>
                        </div>
                    ))}
                </div>

                <div className="reviews-cta scroll-reveal">
                    <a
                        href="https://www.google.com/search?q=sri+sri+sri+hotel+khammam"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                    >
                        Read All Reviews on Google
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
