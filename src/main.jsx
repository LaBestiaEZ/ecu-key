import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const updateSafariBrowserTint = () => {
  const bodyStyle = window.getComputedStyle(document.body)
  const tintColor = bodyStyle.backgroundColor || '#121212'

  document.documentElement.style.setProperty('--safari-browser-tint', tintColor)

  const themeColorMetas = document.querySelectorAll('meta[name="theme-color"]')
  themeColorMetas.forEach((meta) => {
    meta.setAttribute('content', tintColor)
  })
}

window.addEventListener('load', updateSafariBrowserTint)
window.addEventListener('pageshow', updateSafariBrowserTint)

const tintObserver = new MutationObserver(() => {
  updateSafariBrowserTint()
})

tintObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['class', 'style'],
  subtree: true,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

updateSafariBrowserTint()
