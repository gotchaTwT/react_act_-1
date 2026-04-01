import React from 'react'
import './style.css'
import Header from './Header'
import Navigation from './Navigation'
import Sidebar from './Sidebar'
import MainContent from './MainContent'
import Footer from './Footer'

export default function App() {
  return React.createElement(
    'div',
    { className: 'container' },
    React.createElement(Header, null),
    React.createElement(Navigation, null),
    React.createElement(
      'div',
      { className: 'content-wrapper' },
      React.createElement(Sidebar, null),
      React.createElement(MainContent, null)
    ),
    React.createElement(Footer, null)
  )
}
