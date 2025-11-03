import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CabList from './components/CabList';
import ContactForm from './components/ContactForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';
import PaymentSection from './components/PaymentSection';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CabList />
      <Testimonials />
      <PaymentSection /> 
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
