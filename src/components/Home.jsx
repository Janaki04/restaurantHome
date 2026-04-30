import Navbar from "./Navbar";
import Hero from "./Hero";
import Menu from "./Menu";
import Reserve from "./Reserve";
import Chef from "./Chef";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import AuthModal from "./AuthModal"
import { useState } from 'react'


export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-poppins selection:bg-orange-100">
      <Navbar onLoginClick={() => setIsAuthOpen(true)} />
      
      <main>
        <section id="home"><Hero /></section>
        <section id="menu"><Menu /></section>
        <section id="about"><Chef /></section>
        <section id="reservation"><Testimonials /></section>
        <section id="contact"><Footer /></section>
      </main>

      {/* The Sign Up Modal from Screenshot 2026-04-30 at 5.48.22 PM.jpg */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}