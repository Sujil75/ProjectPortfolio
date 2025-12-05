// import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {

  return (
    <>
      {/* <h1>Portfolio</h1> */}
      <Routes>
        <Route exact path='/' element={<Login />} />
        <Route exact path='/register' element={<Register />} />
        <Route exact path='/dashboard' element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App
