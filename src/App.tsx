import React from 'react'
import Dashboard from './page/dashboard'
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

      </Routes>



      </BrowserRouter>

      
    </div>
  )
}

export default App
