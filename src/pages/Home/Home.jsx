import React from 'react'
import './Home.css'
import NavBar from '../../componenets/NavBar/NavBar' 
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../componenets/TitleCards/TitleCards'
import Footer from '../../componenets/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>
        <NavBar/>
        <div className="hero">
            <img src={hero_banner} alt="" className='banner-img'></img>
            <div className='hero-caption'>
                <img src={hero_title} alt="" className='caption-img'></img>
                <p>Discovering his ties to a secret ancient order, a young man living in modern
                     Istanbul embarks on a quest to save the city from an immortal enemy.</p>
                     <div className='hero-btns'>
                        <button className='btn'><img src={play_icon} alt=""></img>Play</button>
                        <button className='btn btn-dark'><img src={info_icon} alt=""></img>More Info</button>

                     </div>
                     <TitleCards/>
            </div>
        </div>
        <div className='more-cards'>
            <TitleCards title={"BlockBuster Movies"} category={"top_rated"}/>
            <TitleCards title={"Only on Netflix"} category={"popular"}/>
            <TitleCards title={"Upcoming"} category={"upcoming"}/>
            <TitleCards title={"Top pics for you"} category={"now_playing"}/>
        </div>
        <Footer/>
    </div>

  )
}

export default Home
