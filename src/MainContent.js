import React from 'react'

export default function MainContent() {
  return React.createElement(
    'div',
    { className: 'main' },
    React.createElement('h2', null, "Welcome to Johnree Mathew A. o's React Web"),
    React.createElement(
      'p',
      { className: 'intro' },
      "This is the layout for my React Activity UI interface. It features a straightforward layout that includes a header, navigation menu, sidebar, primary content section, and footer. The layout is neat and adaptable"
    ),
    React.createElement(
      'div',
      { className: 'feature' },
      React.createElement('h3', null, 'Simple Design'),
      React.createElement('p', null, "React's virtual DOM does the heavy lifting so interactions feel instant, even as the app grows in complexity.Every element earns its place. No clutter, no noise — just structure that lets the content breathe and the logic stay clear.")
    ),
    React.createElement(
      'div',
      { className: 'feature' },
      React.createElement('h3', null, 'Speed by Default'),
      React.createElement('p', null, "React's virtual DOM does the heavy lifting so interactions feel instant, even as the app grows in complexity.")
    ),
    React.createElement(
      'div',
      { className: 'feature' },
      React.createElement('h3', null, 'Built to Last'),
      React.createElement('p', null, 'React rewards curiosity — the more you learn it, the more intuitive it becomes. Each component you write is a building block you can trust.Reliable')
    )
  )
}
