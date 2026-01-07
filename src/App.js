import logo from './logo.svg';
import './App.css';
import Registration from './pages/Registration';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import ProtectedRoutes from './routes/ProtectedRoutes';
import Carts from './pages/Carts';
import { Outlet } from 'react-router-dom';

function App() {
const location=useLocation();
const hideLayoutRoute=["/login","/signin"];
console.log(location.pathname)
const hideLayouts=hideLayoutRoute.includes(location.pathname)
console.log('hideLayouts',hideLayouts)



  return (
    <div className="App">
      {!hideLayouts && <Header/>}
      {/* <h1>Welcome to E-commerce Application</h1> */}
      {/* <Registration /> */}
        {/* <Header /> */}
        <Routes>
          
          <Route path='/dashboard' element={<ProtectedRoutes allowedRoles={['admin','customer']}>
            <Dashboard /> </ProtectedRoutes>}></Route>
          <Route path='/login' element={<LoginPage />}></Route>
          <Route path='/signin' element={<Registration/>}></Route>
          <Route path='/cart' element={<ProtectedRoutes allowedRoles={['admin','customer']}>
            <Carts /></ProtectedRoutes>}></Route>
        </Routes>
          {!hideLayouts && <Footer/>}
        {/* <Footer/> */}
      
    </div>
  );
}

export default App;
