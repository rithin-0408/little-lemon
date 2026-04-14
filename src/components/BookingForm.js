import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Seeded available times generator (deterministic based on date)
export function initializeTimes() {
  return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
}

export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      // Simulate different available times based on date
      const date = new Date(action.date);
      const day = date.getDay();
      if (day === 0 || day === 6) {
        // Weekend - more slots
        return ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '22:00'];
      } else {
        // Weekday - fewer slots
        return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
      }
    default:
      return state;
  }
}

function BookingForm({ availableTimes, dispatch, onSubmit }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '',
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    seating: 'indoor',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Get today's date for min attribute
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (formData.date) {
      dispatch({ type: 'UPDATE_TIMES', date: formData.date });
    }
  }, [formData.date, dispatch]);

  const validate = (data) => {
    const newErrors = {};

    if (!data.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!data.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(data.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!data.date) newErrors.date = 'Date is required';
    if (!data.time) newErrors.time = 'Time is required';
    if (!data.guests) {
      newErrors.guests = 'Number of guests is required';
    } else if (Number(data.guests) < 1 || Number(data.guests) > 10) {
      newErrors.guests = 'Guests must be between 1 and 10';
    }
    if (!data.occasion) newErrors.occasion = 'Please select an occasion';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(formData);
    setErrors(prev => ({ ...prev, [name]: newErrors[name] || '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
      navigate('/confirmed', { state: { booking: formData } });
    }
  };

  const showError = (field) => touched[field] && errors[field];

  return (
    <form
      onSubmit={handleSubmit}
      className="booking-form"
      noValidate
      aria-label="Table Reservation Form"
    >
      {/* Personal Info */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">First Name *</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('firstName') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('firstName') ? 'firstName-error' : undefined}
            placeholder="John"
          />
          {showError('firstName') && (
            <span id="firstName-error" className="error-msg" role="alert">{errors.firstName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name *</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('lastName') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('lastName') ? 'lastName-error' : undefined}
            placeholder="Doe"
          />
          {showError('lastName') && (
            <span id="lastName-error" className="error-msg" role="alert">{errors.lastName}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('email') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('email') ? 'email-error' : undefined}
            placeholder="john@example.com"
          />
          {showError('email') && (
            <span id="email-error" className="error-msg" role="alert">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('phone') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('phone') ? 'phone-error' : undefined}
            placeholder="+1 (555) 000-0000"
          />
          {showError('phone') && (
            <span id="phone-error" className="error-msg" role="alert">{errors.phone}</span>
          )}
        </div>
      </div>

      {/* Booking Info */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            onBlur={handleBlur}
            min={today}
            className={showError('date') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('date') ? 'date-error' : undefined}
          />
          {showError('date') && (
            <span id="date-error" className="error-msg" role="alert">{errors.date}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="time">Time *</label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('time') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('time') ? 'time-error' : undefined}
          >
            <option value="">Select a time</option>
            {availableTimes.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {showError('time') && (
            <span id="time-error" className="error-msg" role="alert">{errors.time}</span>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="guests">Number of Guests *</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            min="1"
            max="10"
            className={showError('guests') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('guests') ? 'guests-error' : undefined}
            placeholder="1-10"
          />
          {showError('guests') && (
            <span id="guests-error" className="error-msg" role="alert">{errors.guests}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion *</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            className={showError('occasion') ? 'error' : ''}
            aria-required="true"
            aria-describedby={showError('occasion') ? 'occasion-error' : undefined}
          >
            <option value="">Select occasion</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="date">Date Night</option>
            <option value="business">Business Meal</option>
            <option value="other">Other</option>
          </select>
          {showError('occasion') && (
            <span id="occasion-error" className="error-msg" role="alert">{errors.occasion}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="seating">Seating Preference</label>
        <select
          id="seating"
          name="seating"
          value={formData.seating}
          onChange={handleChange}
          aria-label="Seating preference"
        >
          <option value="indoor">Indoor</option>
          <option value="outdoor">Outdoor</option>
          <option value="bar">Bar Seating</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="specialRequests">Special Requests</label>
        <input
          type="text"
          id="specialRequests"
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          placeholder="Allergies, accessibility needs, etc."
          aria-label="Special requests or dietary restrictions"
        />
      </div>

      <button
        type="submit"
        className="btn-primary submit-btn"
        aria-label="Submit reservation"
      >
        Reserve a Table
      </button>
    </form>
  );
}

export default BookingForm;
