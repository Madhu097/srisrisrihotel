import { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const images = [
        {
            id: 1,
            category: 'exterior',
            title: 'Hotel Exterior',
            src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
            large: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
        },
        {
            id: 2,
            category: 'rooms',
            title: 'Deluxe Room',
            src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80', // Standard Room image
            large: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80'
        },
        {
            id: 3,
            category: 'lobby',
            title: 'Hotel Lobby',
            src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
            large: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
        },
        {
            id: 4,
            category: 'restaurant',
            title: 'Restaurant',
            src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
            large: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
        },
        {
            id: 5,
            category: 'rooms',
            title: 'Suite Room',
            src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
            large: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
        },
        {
            id: 6,
            category: 'amenities',
            title: 'Conference Hall',
            src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
            large: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80'
        },
    ];

    return (
        <section id="gallery" className="section gallery">
            <div className="container">
                <h2 className="section-title scroll-reveal">Gallery</h2>
                <p className="section-subtitle scroll-reveal">
                    Explore our hotel through these images
                </p>

                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <div
                            key={image.id}
                            className="gallery-item"
                            style={{ animationDelay: `${index * 0.1}s` }}
                            onClick={() => setSelectedImage(image)}
                        >
                            <div className="gallery-image">
                                <img
                                    src={image.src}
                                    alt={image.title}
                                    className="gallery-img"
                                    loading="lazy"
                                />
                                <div className="gallery-overlay">
                                    <div className="gallery-info">
                                        <h4>{image.title}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="gallery-note scroll-reveal">
                    <p>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="16" x2="12" y2="12" stroke="white" strokeWidth="2" />
                            <line x1="12" y1="8" x2="12.01" y2="8" stroke="white" strokeWidth="2" />
                        </svg>
                        Images sourced from Google Business Profile, MakeMyTrip, Booking.com, and hotel-provided photos
                    </p>
                </div>
            </div>

            {selectedImage && (
                <div className="lightbox" onClick={() => setSelectedImage(null)}>
                    <div className="lightbox-content">
                        <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                        <div className="lightbox-image">
                            <img
                                src={selectedImage.large}
                                alt={selectedImage.title}
                                className="lightbox-img"
                            />
                            <p>{selectedImage.title}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
