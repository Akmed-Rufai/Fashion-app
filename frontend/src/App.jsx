import './App.css';
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import AdminNav from './components/Admin/AdminNav';
import { BrowserRouter as Router } from 'react-router-dom'
import { lazy, Suspense } from 'react';
import { useState } from 'react';
import { useSelector } from "react-redux"


const AnimatedPages = lazy(()=> import('./components/AnimatedPage'))

function App() {
  const isAdmin = useSelector((state) => state.nav.isAdmin)
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  return (
    <Router>
      <div className="App">
        <div className="nav">
           {isAdmin ? <AdminNav/> : <Navbar openCart={openCart}/>}
        </div>
        <div className="content">
          <Suspense>
             <AnimatedPages  isCartOpen={isCartOpen} closeCart={closeCart} openCart={openCart}/>
          </Suspense>
        </div>
          <div className="foot">
          <Footer/>
          </div>
      </div>
    </Router>
  );
}


export default App;


