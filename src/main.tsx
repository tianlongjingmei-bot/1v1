import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const page = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

if (root.firstElementChild) {
  ReactDOM.hydrateRoot(root, page)
} else {
  ReactDOM.createRoot(root).render(page)
}
