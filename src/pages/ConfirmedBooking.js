import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <section className="confirmed" aria-label="Booking confirmation">
      <div className="confirmed-card" role="main">
        <div className="confirmed-icon" aria-hidden="true">🎉</div>
        <h1>Booking Confirmed!</h1>
        <p>
          Thank you for choosing Little Lemon. We look forward to welcoming you!
          A confirmation has been sent to your email.
        </p>

        {booking && (
          <div className="booking-details" aria-label="Booking details">
            <p><strong>Name:</strong> {booking.firstName} {booking.lastName}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Guests:</strong> {booking.guests}</p>
            <p><strong>Occasion:</strong> {booking.occasion}</p>
            <p><strong>Seating:</strong> {booking.seating}</p>
            {booking.specialRequests && (
              <p><strong>Special Requests:</strong> {booking.specialRequests}</p>
            )}
          </div>
        )}

        <Link to="/" className="btn-primary" aria-label="Return to homepage">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
