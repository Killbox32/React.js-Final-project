import React from 'react'
import Products from './Products'
import Contact from './Contact'
import Location from './Location'
import HeroSection from '../components/HeroSection'


const Home = () => {
  return (
    <div className=''>
        <HeroSection/>
        <Products/>
        <Contact/>
        <Location/>
    </div>
  )
}

export default Home