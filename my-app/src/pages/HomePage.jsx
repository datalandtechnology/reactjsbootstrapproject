import React from "react";


import AboutUs from '../components/AboutUs'
import Properties from '../components/Properties.jsx';
import Adv from '../components/Adv'
import BackToTop from '../components/BackToTop'

import Header from '../components/Header.jsx';
import Navbar from '../components/Navbar.jsx';
import Services from '../components/Services.jsx';
import Clients from '../components/Clients.jsx';
import Customers from '../components/Customers.jsx';
import Quote from '../components/Quote.jsx';
import Furniture from '../components/Furniture.jsx';
import Contact from '../components/Contact'
import Footer from '../components/Footer.jsx';

const HomePage = ()=>{
    return(
        <>
            <Header />
            <Navbar />
            <AboutUs />
            <Properties />
            <Adv />
            <Services />
            <Clients />
            <Customers />
            <Quote />
            <Furniture />
            <Contact />
            <BackToTop />
        </>
    )
};

export default HomePage;

