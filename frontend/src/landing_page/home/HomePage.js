import React from 'react'
import Hero from './Hero';
import Awards from './Awards';
import OpenAccount from '../../OpenAccount';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import Education from './Education';
import Stats from './Stats';
import Pricing from './Pricing';

function HomePage() {
    return ( 
        <>
            <Navbar/>
            <Hero/>
            <Awards/>
            <Education/>
            <Stats/>
            <Pricing/>
            <OpenAccount/>
            <Footer/>
        </>
    );
}

export default HomePage;