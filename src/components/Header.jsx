import React from 'react';
import {Link} from 'react-router-dom';
import '../styles/Header.css'

function Header(props) {
    return (
        <div className='header'>
            <div>
                <img src="../assets/images/logo.png" alt="Invalid_path" />
            </div>
            <nav>
                <Link to={'/'}>Dashboard</Link>
                <Link to={'/cart'}>Cart</Link>
                <Link to={'/login'}>Login</Link>
                <Link to={'/signin'}>Sign In</Link>
            </nav>
            
        </div>
    );
}

export default Header;