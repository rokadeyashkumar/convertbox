import React from 'react'
import './header.scss';

const Header = () => {
  return (
    <div className='nav'>
      <div className='logo'>CONVERTZ</div>
      <div className='btn'>
        convert
        <span className="arrow-circle">
          <svg xmlns="http://www.w3.org/2000/svg" 
               viewBox="0 0 24 24" 
               fill="none" 
               stroke="currentColor" 
               strokeWidth="4" 
               strokeLinecap="round" 
               strokeLinejoin="round" 
               className="lucide lucide-arrow-right">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </span>
      </div>
    </div>
  )
}

export default Header
