"use client";

import Nav from "../components/homecomponents/Nav";
import Hero from "../components/homecomponents/Hero";
import Features from "../components/homecomponents/Features";
import About from "../components/homecomponents/About";
import Contact from "../components/homecomponents/Contact";
import Footer from "../components/homecomponents/Footer";

const Home = () => {
  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Nav />
      <main>
        <Hero />
        <Features />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
