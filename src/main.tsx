import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App'
import { CartProvaider } from './context/CartContext'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvaider>
      <App/>
    </CartProvaider>
  </StrictMode>
)
