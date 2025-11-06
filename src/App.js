import React from 'react'
import './App.css'
import Home from './Component/Home'
import Navbar from './Component/Navbar'
import About from './Component/About'
import Applicationintegration from './Component/ApplicationIntegration'
import Career from './Component/Career'
import Ecommerce from './Component/Ecommerce'
import OnlineApplication from './Component/OnlineApplication'
import OnlineStore from './Component/OnlineStore'
import TravelAgency from './Component/TravelAgency'
import WebDevelopment from './Component/WebDevelopment'
import Footer from './Component/Footer'
import Contact from './Component/Contact'
import Quote from './Component/Quote'
import ScrollTop from './Component/ScrollTop'
import { Route, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
    return (
        <>
            <Navbar />
            <ScrollTop/>
            <Routes>
                <Route path="/" exact element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/career' element={<Career />} />
                <Route path='/webdevelopment' element={<WebDevelopment />} />
                <Route path='/onlineapplication' element={<OnlineApplication />} />
                <Route path='/applicationintegration' element={<Applicationintegration />} />
                <Route path='/onlinestore' element={<OnlineStore />} />
                <Route path='/travelagency' element={<TravelAgency />} />
                <Route path='/ecommerce' element={<Ecommerce />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/quote' element={<Quote/>} />
            </Routes>
<Footer />

        </>
    )
}

export default App
