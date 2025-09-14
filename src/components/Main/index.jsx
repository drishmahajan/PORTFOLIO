import React from 'react';

/* Components */
import About from './About';
import Project from './Project';
import Contact from './Contact';


const Main = () => (
  <main>
    <section id="home">
      {/* If you have a Hero or landing section, include it here */}
  
    </section>

    <section id="about">
      <About />
    </section>

    <section id="projects">
      <Project />
    </section>

    <section id="contact">
      <Contact />
    </section>
  </main>
);

export default Main;
