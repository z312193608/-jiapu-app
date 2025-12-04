import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-decoration left"></div>
      <div className="header-content">
        <h1 className="title">
          <span className="title-main">家族世系谱</span>
          <span className="title-sub">绵延十一世 薪火永相传</span>
        </h1>
      </div>
      <div className="header-decoration right"></div>
    </header>
  )
}

export default Header

