import React,{useEffect} from 'react';
import './App.css';
import Home from'./Components/Home';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import  Login  from  './Components/Login';
import  Sign  from  './Components/Sign';

import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import Prism from './Components/Prism';

function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
    

<div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
  <Prism
    animationType="rotate"
    timeScale={0.5}
    height={3.5}
    baseWidth={5.5}
    scale={3.6}
    hueShift={0}
    colorFrequency={1}
    noise={0}
    glow={1}
  />
</div>
    
       <HashRouter><Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Products" element={<Products/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>
         
         <Route path="/Login" element={<Login/>}/>
       
          <Route path="/Sign" element={<Sign/>}/>
      </Routes></HashRouter>

    </>
  );
}

export default App;