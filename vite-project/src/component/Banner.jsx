import React from 'react'
import banner from '../assets/banner.png'

export const Banner = () => {
  return (
    <div className="bg-[url(./assets/banner.png)] bg-no-repeat bg-center bg-cover
     h-[100vh] w-[100%] relative"> 
        <h1 className='text-[64px] font-bold text-center pt-[220px]'>Get in touch</h1>
        <p className='text-[12px] text-[#29313D] font-normal text-center leading-[200%]'>Contact us for a quote, help to join the team</p>

    </div>
  )
}
export default Banner