import './App.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Header from './components/Header'

function ContentWrapper() {
  // Контейнер для содержимого страниц.
  // useLocation позволяет при необходимости реагировать на смену URL.
  useLocation()
  return (
    <div>
      {/* 
        Routes — блок маршрутизации. 
        Он анализирует текущий путь и выбирает подходящий Route.
        Route — правило: какой компонент показывать для конкретного пути.
      */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
    <Header/>   
      <ContentWrapper />
       <Footer/>  
  </BrowserRouter>

  )
}

export default App
