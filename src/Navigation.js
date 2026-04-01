import React from 'react'

export default function Navigation() {
  return React.createElement(
    'div',
    { className: 'nav' },
    React.createElement('a', { href: '#' }, 'Home'),
    React.createElement('a', { href: '#' }, 'About'),
    React.createElement('a', { href: '#' }, 'Services'),
    React.createElement('a', { href: '#' }, 'Contact')
  )
}
