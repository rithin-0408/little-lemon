import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import BookingForm, { initializeTimes, updateTimes } from '../components/BookingForm';

// Helper to render with router
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

const mockDispatch = jest.fn();
const mockOnSubmit = jest.fn();
const availableTimes = ['17:00', '18:00', '19:00', '20:00', '21:00'];

describe('initializeTimes', () => {
  test('returns an array of available times', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test('returns times in HH:MM format', () => {
    const times = initializeTimes();
    times.forEach(time => {
      expect(time).toMatch(/^\d{2}:\d{2}$/);
    });
  });
});

describe('updateTimes', () => {
  test('returns updated times for a given date', () => {
    const state = initializeTimes();
    const action = { type: 'UPDATE_TIMES', date: '2025-06-14' };
    const newTimes = updateTimes(state, action);
    expect(Array.isArray(newTimes)).toBe(true);
    expect(newTimes.length).toBeGreaterThan(0);
  });

  test('returns more times on weekends', () => {
    const state = initializeTimes();
    // Saturday
    const saturdayAction = { type: 'UPDATE_TIMES', date: '2025-06-14' };
    const saturdayTimes = updateTimes(state, saturdayAction);
    // Monday
    const mondayAction = { type: 'UPDATE_TIMES', date: '2025-06-16' };
    const mondayTimes = updateTimes(state, mondayAction);
    expect(saturdayTimes.length).toBeGreaterThan(mondayTimes.length);
  });

  test('returns state unchanged for unknown action', () => {
    const state = ['17:00', '18:00'];
    const result = updateTimes(state, { type: 'UNKNOWN' });
    expect(result).toEqual(state);
  });
});

describe('BookingForm', () => {
  test('renders the booking form', () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test('renders submit button', () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    expect(screen.getByRole('button', { name: /submit reservation/i })).toBeInTheDocument();
  });

  test('shows validation errors when form is submitted empty', async () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /submit reservation/i }));
    await waitFor(() => {
      expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/date is required/i)).toBeInTheDocument();
    });
  });

  test('shows email validation error for invalid email', async () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'invalidemail' } });
    fireEvent.blur(emailInput);
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
  });

  test('shows guest count validation for out-of-range value', async () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    const guestInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestInput, { target: { value: '15' } });
    fireEvent.blur(guestInput);
    await waitFor(() => {
      expect(screen.getByText(/guests must be between 1 and 10/i)).toBeInTheDocument();
    });
  });

  test('renders all available time options', () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    availableTimes.forEach(time => {
      expect(screen.getByRole('option', { name: time })).toBeInTheDocument();
    });
  });

  test('dispatches UPDATE_TIMES when date changes', () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    const dateInput = screen.getByLabelText(/date/i);
    fireEvent.change(dateInput, { target: { value: '2025-12-25' } });
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'UPDATE_TIMES',
      date: '2025-12-25',
    });
  });

  test('does not call onSubmit when form has errors', async () => {
    renderWithRouter(
      <BookingForm
        availableTimes={availableTimes}
        dispatch={mockDispatch}
        onSubmit={mockOnSubmit}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /submit reservation/i }));
    await waitFor(() => {
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });
});
