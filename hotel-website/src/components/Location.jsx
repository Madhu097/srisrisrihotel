import './Location.css';

const Location = () => {
    const landmarks = [
        { icon: '🚂', name: 'Khammam Railway Station', distance: '4.5 km' },
        { icon: '🚌', name: 'Khammam Bus Stand', distance: '3.2 km' },
        { icon: '🏞️', name: 'Lakaram Lake', distance: '5.8 km' },
        { icon: '🏰', name: 'Khammam Fort', distance: '4.1 km' },
    ];

    return (
        <section id="location" className="section location">
            <div className="container">
                <h2 className="section-title scroll-reveal">Location & Map</h2>
                <p className="section-subtitle scroll-reveal">
                    Conveniently located in the heart of Khammam
                </p>

                <div className="location-content scroll-reveal">
                    <div className="location-info">
                        <div className="address-card">
                            <div className="address-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                            </div>
                            <div className="address-content">
                                <h3>Our Address</h3>
                                <p>
                                    Vijaynagar Colony 2, Raparthi Nagar,<br />
                                    Bank Colony, Khammam,<br />
                                    Telangana – 507002
                                </p>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Sri+Sri+Sri+Hotel+Khammam"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    Get Directions
                                </a>
                            </div>
                        </div>

                        <div className="landmarks">
                            <h3>Nearby Landmarks</h3>
                            <div className="landmarks-list">
                                {landmarks.map((landmark, index) => (
                                    <div key={index} className="landmark-item">
                                        <span className="landmark-icon">{landmark.icon}</span>
                                        <div className="landmark-info">
                                            <span className="landmark-name">{landmark.name}</span>
                                            <span className="landmark-distance">{landmark.distance}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="map-container">
                        <div className="map-placeholder">
                            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            <p>Google Maps Embed</p>
                            <span className="map-note">
                                Integrate with: <br />
                                <code>https://www.google.com/maps/embed?...</code>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;
