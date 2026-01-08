import './Dining.css';

const Dining = () => {
    return (
        <section id="dining" className="section dining">
            <div className="container">
                <h2 className="section-title scroll-reveal">Food & Dining</h2>
                <p className="section-subtitle scroll-reveal">
                    Savor delicious meals in our comfortable dining environment
                </p>

                <div className="dining-content scroll-reveal">
                    <div className="dining-image">
                        <img
                            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                            alt="Restaurant Interior"
                            className="dining-img"
                            loading="lazy"
                        />
                    </div>

                    <div className="dining-info">
                        <p className="dining-description">
                            The hotel features an in-house restaurant serving freshly prepared meals in a
                            comfortable dining environment. Guests can enjoy breakfast options and a convenient
                            room service dining experience during their stay.
                        </p>

                        <div className="dining-highlights">
                            <div className="highlight-card">
                                <div className="highlight-icon">🍽️</div>
                                <h4>Restaurant & Bar</h4>
                                <p>Full-service dining with a variety of cuisines</p>
                            </div>

                            <div className="highlight-card">
                                <div className="highlight-icon">☕</div>
                                <h4>Breakfast Available</h4>
                                <p>Start your day with a delicious breakfast</p>
                            </div>

                            <div className="highlight-card">
                                <div className="highlight-icon">🛎️</div>
                                <h4>Room Service</h4>
                                <p>Enjoy meals in the comfort of your room</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dining;
