import React from 'react'
import logo from "../assets/logo.png"




const NavBar = () => {
  return (
    <>
      <nav className='flex w-[1200px] justify-between px-[255px] items-center pt-5 absolute top-[30px] left-[100px] z-1'>
       <img src={logo} alt="" />
        <ul className='flex gap-[48px]'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Works</a></li>
            <li><a href="#">Blog</a></li>
        </ul>
        <button className='px-[20px] py-[10px] border-[1px] rounded-[18px]
        text-[#FF5538] font-semibold text-[12px] '>Contact us</button>
    </nav>
    
    </>
  )
}

export default NavBar