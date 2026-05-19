import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/footer';
import Referal from './pages/referal';
import AboutUs from './pages/aboutus';
import Blog from './pages/blog';
import Features from './pages/features';
import Home from './pages/home';
import Pricing from './pages/pricing';
import Product from './pages/product';
import Contact from './pages/Contact';
import Resource from './pages/resource';
import Updates from './pages/updates';
import Solution from './pages/Solution';
import Knowledge from './pages/knowledge';
import Affiliate from './pages/affiliate';
import Liveclass from './pages/liveclass';
import Careers from './pages/careers';




const App = () => {
  return (
    <div>
        <BrowserRouter>
           <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
                <Route path="/aboutus" element={<AboutUs />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/features" element={<Features />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/product" element={<Product />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/resource" element={<Resource />} />
                <Route path="/updates" element={<Updates />} />
                <Route path="/solution" element={<Solution />} />
                <Route path="/knowledge" element={<Knowledge />} />
                <Route path="/affiliate" element={<Affiliate />} />
                <Route path="/liveclass" element={<Liveclass />} />
                <Route path="/careers" element={<Careers />} />
            <Route path="/referal" element={<Referal />} />
          </Routes>

               <Footer />
        </BrowserRouter>
 
    </div>
  )
}

export default App



