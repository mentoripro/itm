import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import HomePage from './pages/Home/HomePage'

function App() {

  return (
    <>
      
      <Routes>
        <Route path='/' element={<HomePage/>}/>
      </Routes>

      <Footer/>
    </>
  )
}

export default App
