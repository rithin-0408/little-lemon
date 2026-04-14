import React from 'react';
import { Link } from 'react-router-dom';

const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description: 'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    emoji: '🥗',
    bg: '#e8f5e9',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    emoji: '🍞',
    bg: '#fff3e0',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    emoji: '🍋',
    bg: '#fffde7',
  },
];

const testimonials = [
  { id: 1, name: 'Sarah M.', stars: 5, review: 'Absolutely amazing food! The Greek salad was fresh and delicious. Will definitely come back.', avatar: '👩' },
  { id: 2, name: 'James K.', stars: 5, review: 'Best Mediterranean restaurant in Chicago. The atmosphere is wonderful and staff is very friendly.', avatar: '👨' },
  { id: 3, name: 'Emma L.', stars: 4, review: 'The lemon dessert is to die for! Highly recommend booking in advance as it gets very busy.', avatar: '👩‍🦱' },
  { id: 4, name: 'Mike R.', stars: 5, review: 'Celebrated our anniversary here and it was perfect. Incredible food and excellent service.', avatar: '🧔' },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-label="Hero section">
        <div className="hero-inner">
          <div className="hero-content">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family owned Mediterranean restaurant, focused on traditional
              recipes served with a modern twist. Come and experience the finest
              Mediterranean cuisine in the heart of Chicago.
            </p>
            <Link to="/booking" className="btn-primary" aria-label="Reserve a table at Little Lemon">
              Reserve a Table
            </Link>
          </div>
          <div className="hero-image" role="img" aria-label="Little Lemon restaurant food">
            🍋
          </div>
        </div>
      </section>

      {/* Specials */}
      <section className="specials" id="specials" aria-label="Weekly specials">
        <div className="specials-header">
          <h2>This Week's Specials!</h2>
          <Link to="/booking" className="btn-primary">Online Menu</Link>
        </div>
        <div className="specials-grid">
          {specials.map(item => (
            <article key={item.id} className="special-card" aria-label={item.name}>
              <div className="special-card-img" style={{ background: item.bg }} role="img" aria-label={item.name}>
                {item.emoji}
              </div>
              <div className="special-card-body">
                <div className="special-card-header">
                  <h3>{item.name}</h3>
                  <span className="price" aria-label={`Price: ${item.price}`}>{item.price}</span>
                </div>
                <p>{item.description}</p>
                <a href="#specials" className="order-link" aria-label={`Order ${item.name} for delivery`}>
                  Order a delivery 🛵
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" aria-label="Customer testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <article key={t.id} className="testimonial-card" aria-label={`Review by ${t.name}`}>
              <div className="stars" aria-label={`${t.stars} out of 5 stars`}>
                {'⭐'.repeat(t.stars)}
              </div>
              <div className="reviewer">
                <div className="reviewer-avatar" role="img" aria-label={`${t.name} avatar`}>{t.avatar}</div>
                <div className="reviewer-name">{t.name}</div>
              </div>
              <p>"{t.review}"</p>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about" id="about" aria-label="About Little Lemon">
        <div className="about-inner">
          <div className="about-content">
            <h2>Little Lemon</h2>
            <h3>Chicago</h3>
            <p>
              Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the
              United States to pursue their shared dream of owning a restaurant. To craft the menu,
              Mario relies on recipes from their grandmother, which they remember from their
              childhood in Italy. The restaurant has been open since 2012, and it quickly became
              a community favorite, hosting local events and family gatherings.
            </p>
          </div>
          <div className="about-images" aria-hidden="true">
            <div className="about-img">👨‍🍳</div>
            <div className="about-img">🍽️</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
