# 🍋 Little Lemon Restaurant - Front-End Capstone Project

A React web application for the Little Lemon restaurant, built as the capstone project for the Meta Front-End Developer Professional Certificate on Coursera.

## 🌐 Live Demo

[View Live Project](#) _(Add your deployed URL here)_

## 📋 Features

- **Responsive Design** - Works on all screen sizes (mobile, tablet, desktop)
- **Table Booking Form** - Full form with client-side validation
- **Semantic HTML** - Proper use of HTML5 semantic elements
- **Accessibility** - ARIA labels, roles, and keyboard navigation
- **Unit Tests** - Tests for booking form and utility functions
- **React Router** - Multi-page navigation (Home, Booking, Confirmation)
- **State Management** - `useState` and `useReducer` hooks

## 🛠️ Tech Stack

- React 18
- React Router DOM 6
- CSS3 (CSS Variables, Grid, Flexbox)
- Jest & React Testing Library

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/little-lemon.git

# Navigate to the project
cd little-lemon

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js        # Navigation header
│   ├── Footer.js        # Site footer
│   └── BookingForm.js   # Reservation form with validation
├── pages/
│   ├── HomePage.js      # Landing page with specials & testimonials
│   ├── BookingPage.js   # Reservation page
│   └── ConfirmedBooking.js  # Confirmation page
├── tests/
│   └── BookingForm.test.js  # Unit tests
├── App.js               # Root component with routing
├── App.css              # Global styles
└── index.js             # Entry point
```

## ✅ Grading Criteria Met

- [x] UX/UI design followed from Figma wireframes
- [x] Semantic HTML tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- [x] Accessibility tags (aria-label, aria-required, aria-describedby, role)
- [x] Booking form with full validation
- [x] Unit tests for BookingForm and utility functions
- [x] Responsive design (mobile, tablet, desktop)
- [x] Committed to Git repository
- [x] README with setup instructions

## 👨‍💻 Author

Built by [Your Name] as part of the Meta Front-End Developer Capstone on Coursera.
