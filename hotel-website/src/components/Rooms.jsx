import { useState } from 'react';
import './Rooms.css';

const Rooms = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const roomCategories = [
        { id: 'all', name: 'All Rooms' },
        { id: 'standard', name: 'Standard' },
        { id: 'deluxe', name: 'Deluxe' },
        { id: 'executive', name: 'Executive' },
        { id: 'suite', name: 'Suite' },
    ];

    const rooms = [
        {
            id: 1,
            category: 'standard',
            name: 'Standard Room',
            description: 'Comfortable and affordable rooms perfect for budget-conscious travelers',
            features: ['AC', 'Free Wi-Fi', 'TV', 'Attached Bathroom'],
            image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            category: 'deluxe',
            name: 'Deluxe Room',
            description: 'Spacious rooms with modern amenities for a premium experience',
            features: ['AC', 'Free Wi-Fi', 'LED TV', 'Mini Fridge', 'Work Desk'],
            image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            category: 'executive',
            name: 'Executive Room',
            description: 'Elegant rooms designed for business travelers seeking comfort',
            features: ['AC', 'Free Wi-Fi', 'Smart TV', 'Mini Bar', 'Seating Area'],
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            category: 'suite',
            name: 'Suite Room',
            description: 'Luxurious suites offering the ultimate in comfort and space',
            features: ['AC', 'Free Wi-Fi', 'Premium TV', 'Living Room', 'Kitchenette'],
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
        },
    ];

    const amenities = [
        { icon: '❄️', name: 'Air Conditioning' },
        { icon: '📶', name: 'Free Wi-Fi' },
        { icon: '🍽️', name: '24hr Room Service' },
        { icon: '🍴', name: 'Restaurant & Bar' },
        { icon: '🛗', name: 'Elevator Access' },
        { icon: '⚡', name: 'Power Backup' },
        { icon: '🅿️', name: 'Parking Facility' },
        { icon: '🚭', name: 'Non-Smoking Rooms' },
    ];

    const filteredRooms = activeCategory === 'all'
        ? rooms
        : rooms.filter(room => room.category === activeCategory);

    return (
        <section id="rooms" className="section rooms">
            <div className="container">
                <h2 className="section-title scroll-reveal">Rooms & Amenities</h2>
                <p className="section-subtitle scroll-reveal">
                    Choose from our range of comfortable and well-appointed rooms
                </p>

                <div className="room-categories scroll-reveal">
                    {roomCategories.map((category) => (
                        <button
                            key={category.id}
                            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                <div className="rooms-grid" key={activeCategory}>
                    {filteredRooms.map((room, index) => (
                        <div
                            key={room.id}
                            className="room-card"
                        >
                            <div className="room-image">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="room-img"
                                    loading="lazy"
                                />
                                <div className="room-badge">{room.category}</div>
                            </div>
                            <div className="room-content">
                                <h3>{room.name}</h3>
                                <p>{room.description}</p>
                                <div className="room-features">
                                    {room.features.map((feature, idx) => (
                                        <span key={idx} className="feature-tag">{feature}</span>
                                    ))}
                                </div>
                                <button className="btn btn-primary btn-book">
                                    Book This Room
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="amenities-section scroll-reveal">
                    <h3>Hotel Amenities</h3>
                    <div className="amenities-grid">
                        {amenities.map((amenity, index) => (
                            <div key={index} className="amenity-item">
                                <span className="amenity-icon">{amenity.icon}</span>
                                <span className="amenity-name">{amenity.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rooms;
