import React from 'react'

export default function Sidebar() {
  return React.createElement(
    'div',
    { className: 'sidebar' },
    React.createElement('h3', null, 'Sidebar'),
    React.createElement(
      'ul',
      null,
      React.createElement('li', null, 'Dashboard'),
      React.createElement('li', null, 'Projects'),
      React.createElement('li', null, 'Support')
    )
  )
}
