import '../style/navbar.css'
import logo from '../assets/symbol.png'
import search from '../assets/search1.svg'
import arrow from '../assets/arrow-down.svg'
import searchChw from '../assets/search.svg'
import fav from '../assets/favorite.svg'
import chat from '../assets/chat1.png'
import bell from '../assets/bell1.png'
import Avata from '../assets/avatar.png'
import addbutton from '../assets/addButton.png'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'
import { useState } from 'react'   

type NavbarProps = {
  toggleModal: () => void;
};

export default function Navbar({toggleModal}:NavbarProps) {
  const navigate=useNavigate()
  const {user}=useAuth()

  const [menuOpen, setMenuOpen] = useState(false) 

  function handleSellClick(){
    if(!user){
      toast.error("Please login to post an ad.")
    }else{
      navigate('/post-ad')
    }
  }

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <img src={logo} className="navbar-logo" />

        
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <div className="search-box">
            <img src={search} className="search-icon" />
            <input type="text" className="search-input"/>
            <img src={arrow} className="arrow-icon"/>
          </div>

          <div className="search-wrapper">
            <input type="text" placeholder='search' className="search-input2"/>
          </div>
          <div className='search-bar'>
            <img src={searchChw} className="search-icon2" />
          </div>
          <div className='text'>
            <p>English</p>
            <img src={arrow} className="arrow-icon"/>
          </div>
          <div className='fev'>
            <img src={fav} />
          </div>
          <div className='chat'>
            <img src={chat} />
          </div>
          <div className='bell'>
            <img src={bell}/>
          </div>
          <div className='Avata'>
            <img src={Avata} />
          </div>
          <div className='arow'>
            <img src={arrow} onClick={toggleModal} />
          </div>
          <div className='sell' onClick={handleSellClick}>
            <img src={addbutton} />
          </div>
        </div>
      </nav>
    </div>
  )
}
