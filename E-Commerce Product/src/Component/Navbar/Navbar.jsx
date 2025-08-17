import Cartlist from '../Cart/Cartlist'
import './Navbar.css'
import log_light from './Navbar_React_Assets/day.png';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';



import search_icon_light from "./Navbar_React_Assets/search-w.png";




const Navbar=()=> {
  const navigate = useNavigate();
  
  return (
      <div className="navbar">
        
        <img  src={log_light} alt="" className='logo' />
        <ul>
            <li>Home</li>
             <li>Products</li>
              <li>Feature</li>
               <li>About</li>
                
        </ul>

        <div className='search-bar'>
              <input type="text" placeholder='Search' />
        <img  src={search_icon_light} alt="" />
        </div>

    
      <div className='cart ' onClick={()=> { navigate('/Cart') }} > <h3 >Cart </h3></div>
          </div>
          
  )
}

export default Navbar;