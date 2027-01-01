import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Founders from './Founders';
import HeroSection from './HeroSection';
import About from './About';
import ProjectSlide from './ProjectSlide';
import Produce from './Produce';
import Services from './Services';

function HomePage() {
  return (
    <>
      <div className=" bg-gray-100 min-h-screen flex flex-col">
        <Header />
        <div className="m-3">
          <HeroSection />
          <About />
        </div>
        <Services />
        <ProjectSlide />
        <Produce />
        <Founders />
        <Footer />
      </div>
    </>
  );
}

export default HomePage;
