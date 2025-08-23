import React from 'react'
import './style/index.scss'

const LandingPage = () => {
  return (
    <div className="landing-container">
      <h1 className="landing-title">Landing page title</h1>
      <p className="landing-subtitle">
        Subheading that sets up context, shares more info about the website, or <br />
        generally gets people psyched to keep scrolling.
      </p>
      <div className="landing-button">
        <div className="bt-name">
        Convert</div>
        <span className="landing-arrow-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="landing-arrow"
          >
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </span>
      </div>
    </div>
  )
}

export default LandingPage
