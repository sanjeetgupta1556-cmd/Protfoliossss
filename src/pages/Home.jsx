

import React from 'react'; // Fixed Capital R
import Hero from '../components/Hero';
import About from '../components/About';
import Skill from '../components/Skill';
import Projects from '../components/Projects';
import WorkExperience from '../components/WorkExprence';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Skill />
            <Projects />
            <WorkExperience />
            <Contact />
        </div>
    )
}

export default Home;