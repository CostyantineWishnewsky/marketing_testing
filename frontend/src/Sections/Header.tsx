

import {Link} from 'react-router-dom'
   
import './Header.css';

// import logo_360 from '../assets/icons/logo_360.svg'
import logo from '../assets/icons/logo.svg'

function Header() {
  return (
    <header className="header">
      <Link className="header-link" to="/" >

      <img className="header-logo" src={logo} alt="" />
      </Link>
      

      
    </header>
  );
}

export default Header;
