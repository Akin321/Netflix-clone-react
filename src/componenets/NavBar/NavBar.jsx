import React, { useEffect, useRef } from 'react'
import './NavBar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import {logout} from '../../firebase'
const NavBar = () => {
  const navRef=useRef();
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY>=80){
        navRef.current.classList.add("nav-dark");
      }
      else{
        navRef.current.classList.remove("nav-dark");
      }
    },[])
  })
  return (
    <div className='navbar' ref={navRef}>
      <div className='navbar-left'>
        <img src={logo} alt="logo"/>
        <ul>
            <li>Home</li>
            <li>Tv Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My list</li>
            <li>Browse by Languages</li>
        </ul>
      </div>
      <div className='navbar-right'>
        <img src={search} alt="search_logo" className='icons'></img>
        <p>children</p>
        <img src={bell_icon} alt="bell_logo" className='icons'></img>
        <div className='navbar-profile'>
            <img src={profile_img} alt="profileimg" className='profile'></img>
            <img src={caret_icon} alt="img" ></img>
            <div className="dropdown">
                <p onClick={()=>logout()}>Sign Out</p>
            </div>
        </div>

      </div>
    </div>
  )
}

export default NavBar
