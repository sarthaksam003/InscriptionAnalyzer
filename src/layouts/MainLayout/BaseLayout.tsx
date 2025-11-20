// import Navbar from '@components/Navbar/Navbar';
import React, { Suspense, useRef } from 'react';
import { Outlet } from 'react-router-dom';

import CircularProgess from '@components/Spinner/CircularProgess';
import Nav from '@components/Navbar/Nav';
import Nav1 from '@/components/Navbar/Nav1.js';
import UX4GNavbar from '@/components/Navbar/UX4GNavbar';
import Footer from '@/views/Home/Footer';

const BaseLayout: React.FC = () => {
  const homeRef = useRef(null);
  const fdRef = useRef(null);
  const hiwRef = useRef(null);
  const rdRef = useRef(null);
  const communityRef = useRef(null);
  const startRef = useRef(null);
  const NAV_HEIGHT_OFFSET = 60;

  const scrollToSection = (yScrollPosition) => {
    // if (ref && ref.current) {
    //   // Calculate the position to scroll to
    //   const scrollToY = ref.current.offsetTop - NAV_HEIGHT_OFFSET;

    //   // Use window.scrollTo() for explicit Y control
    //   window.scrollTo({
    //     top: scrollToY,
    //     behavior: 'smooth'
    //   });
    // }
    // console.log(ref);
    window.scrollTo({
      top: yScrollPosition,
      behavior: 'smooth'
    });
  };

  return (
    <div className="flex flex-col background">

      {/* <Nav scrollToSection={scrollToSection} /> */}
      <Nav1 scrollToSection={scrollToSection} />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-primary-background scrollbar-hide px-4 sm:px-6 lg:px-8 ">
        <div className="text-text-secondary py-8 sm:py-12">
          <Suspense fallback={<CircularProgess />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
      <button className="ux4g-button btn-primary" aria-label="Accessibility Options">
      </button>
      <Footer />
    </div>
  );
};

export default BaseLayout;
