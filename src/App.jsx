import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Components/templates/Login/Login'
import ProductDetails from './Components/templates/Product/List'
import Register from './Components/templates/Register/Register'


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element ={<Register />} />
        <Route path='/product' element={<ProductDetails />} />
      </Routes>
    </Router>
  )
}

export default App
