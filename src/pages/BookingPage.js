import React, { useReducer } from 'react';
import BookingForm, { initializeTimes, updateTimes } from '../components/BookingForm';

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());

  const submitForm = (formData) => {
    // In a real app, this would call an API
    console.log('Booking submitted:', formData);
    return true;
  };

  return (
    <section className="booking-page" aria-label="Table reservation page">
      <div className="booking-container">
        <h1>Little Lemon</h1>
        <h2>Reserve a Table</h2>
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          onSubmit={submitForm}
        />
      </div>
    </section>
  );
}

export default BookingPage;
