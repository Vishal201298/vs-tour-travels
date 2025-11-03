import React from 'react';
import './Testimonials.css';

const feedbacks = [
  { name: "Vivek Soni – Jaipur", msg: "Best cab service! Clean cars, reasonable rates, and friendly drivers." },
  { name: "Anjali Mehra – New Delhi", msg: "Our family tour was amazing. Super comfortable ride!" },
  { name: "Priya Nair – Kochi", msg: "Professional service with great support. Excellent experience!" },
  { name: "Rahul Sharma – Mumbai", msg: "The driver was polite and punctual. The trip was smooth and hassle-free." },
  { name: "Sneha Verma – Lucknow", msg: "VS Tour & Travels made our journey memorable. Highly recommended!" },
  { name: "Rohit Kumar – Varanasi", msg: "Very professional and reliable service. I always book with them now!" },
];

export default function Testimonials() {
  return (
    <section id="review" className="testimonials">
      <h2>Client Reviews</h2>
      <div className="testimonial-grid">
        {feedbacks.map((fb, i) => (
          <div className="testimonial-card" key={i}>
            <p>"{fb.msg}"</p>
            <h4>{fb.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
