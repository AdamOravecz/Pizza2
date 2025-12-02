import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import PizzaList from './PizzaList'
import PizzaDetail from './PizzaDetail'

function App() {
  return (
    <Router>
      <div className="app">
        <header style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h1 style={{margin:0}}>Pizza lista</h1>
          <nav>
            <Link to="/">Lista</Link>
          </nav>
        </header>

        <main style={{marginTop:16}}>
          <Routes>
            <Route path="/" element={<PizzaList />} />
            <Route path="/pizza/:id" element={<PizzaDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
