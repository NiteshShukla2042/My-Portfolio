import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { About } from '../pages/About';
import { Booking } from '../pages/Booking';
import { BookingConfirmed } from '../pages/BookingConfirmed';
import { Contact } from '../pages/Contact';
import { Home } from '../pages/Home';
import { Payment } from '../pages/Payment';
import { Projects } from '../pages/Projects';
import { Services } from '../pages/Services';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/booking-success" element={<BookingConfirmed />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
