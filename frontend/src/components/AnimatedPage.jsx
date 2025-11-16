
import Reg from './Reg';
import Login from './Login';
import Trouser from '../nested/trouser'
import Skirts from '../nested/skirts'
import Shirt from '../nested/shirt'
import Suits from '../nested/suit';
import Native from '../nested/native';
import AdminPage from './Admin/AdminPage'
import Service from './Service'
import AdminLogin from '../components/Admin/AdminLogin'
import Admin from './Admin/Admin';
import AdminReg from '../components/Admin/AdminReg'
import Root from './Root';
import { useSelector } from "react-redux";
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion';
import { lazy } from 'react'
import Uploads from './uploads';
import Shop from './shop';
import Profile from './Profile';
import Comment from './comments';
import AdminCatalog from './Admin/AdminCatalog';
import EditShirt from '../components/editShirt';
import UserProfile from './userProfile';
import Catalog from './catalog';
import CatComment from './catComment';
import CatDetails from './catDetails';
import NotFound from './notFound';
import EditSkirt from './editSkirt';
import EditTrouser from './editTrouser';
const Contact = lazy(()=> import('./Contact'))
const Home = lazy(()=> import('./Home'))


const AnimatedPages = ({openCart, isCartOpen, closeCart}) => {
  const user = useSelector((state) => state.auth.user);
  const admin = useSelector((state) => state.admin.admin);
  const location = useLocation();
  
  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
           <Route  path='service/*'  element= {user ? <Service/> : <Navigate to ="/register"/>}>
            <Route  path='trouser'element={<Trouser/>} />
            <Route path='shirt' element={ <Shirt/>} /> 
            <Route path='skirts' element={<Skirts/>} />
            <Route path='suits' element={<Suits/>} />
            <Route path='native' element={<Native/>} />
           </Route>
           <Route path='admin/*' element= { admin ? <AdminPage/> : <Navigate to='/adminlogin'/> } >
              <Route  path='uploads' element= {<Uploads/>}/>
              <Route  path='admin' element= {<Admin/>}/>
              <Route  path='profile' element= {<Profile/>}/>
              <Route  path='admincatalog/:id' element= {<AdminCatalog/>}/>
           </Route>
           <Route path='/' element={ <Root/>}>
              <Route index element={ <Home/>}/>
              <Route  path='contact' element={ <Contact/>}/>
              <Route  path='userprofile' element={ user ? <UserProfile/> : <Navigate to="/login"/>}/>
              {/* <Route  path='edit1/:id' element={ <Edit1 />}/>  */}
              <Route  path='register' element={ <Reg /> }/>
              <Route  path='login' element={ <Login />}/>
              <Route  path='shop' element={ user || admin ? <Shop 
              closeCart={closeCart} openCart={openCart} isCartOpen={isCartOpen}/>: <Navigate to='/login'/>}/>
              <Route  path='register' element={ <Reg /> } />
              <Route  path='comments/:id' element={user || admin ? <Comment /> : <Navigate to='/login'/> }/>
              <Route  path='catcomments/:id' element={user || admin ? <CatComment /> : <Navigate to='/login'/> }/>
              <Route  path='adminlogin' element= { <AdminLogin/> }/>
              <Route  path='adminreg' element={ <AdminReg /> }/>
              <Route path="*" element={<NotFound />} />
              <Route  path='editshirt/:id' element={user ? <EditShirt/>: <Navigate to='/login' />}/>
              <Route  path='editskirt/:id' element={user ? <EditSkirt/>: <Navigate to='/login' />}/>
              <Route  path='edittrouser/:id' element={user ? <EditTrouser/>: <Navigate to='/login' />}/>
              <Route  path='catdetails/:id' element={user || admin ? <CatDetails/>: <Navigate to='/login' />}/>
              <Route  path='catalog' element={  user || admin ? <Catalog/>: <Navigate to='/login'/> }/>
           </Route>
      </Routes>
    </AnimatePresence>
     );
} 
 
export default AnimatedPages;