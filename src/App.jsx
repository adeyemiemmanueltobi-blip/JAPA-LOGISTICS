//import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import { Routes, Route} from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import Register from './pages/Register'
import Login from './pages/Login'
function App() {
  
  return (
    <>
    <Header />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </>
  )
}

// /Users/user/Desktop/React_Application/japa_logistics/src/pages
export default App