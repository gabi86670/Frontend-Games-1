// import { useState } from 'react'
import logo from './assets/logo.png';
import { Routes, Route, Link} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Hanoi from './pages/Hanoi';
import Snake from './pages/Snake';
import Memory from './pages/Memory';
import Conveyor from './pages/Conveyor';
import './App.css'
import TicTacToe from './pages/TicTacToe';
import HigherLower from './pages/HigherLower';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <img className="logo" alt="logo of character" src={logo} height="50px" width="50px"></img>
        <div className="links">
          <div className="nav-desktop">
            <Link to="/">Home</Link> |
            <Link to="/snake">Snake</Link> |
            <Link to="/hanoi">Hanoi</Link> |
            <Link to="/memory">Memory</Link> |
            <Link to="/conveyor">Conveyor</Link> |
            <Link to="/tictac">TicTac</Link> |
            <Link to="/higherlower">HigherLower</Link>

          </div>
          <div className="nav-mobile">
            <Link to="/">H</Link> |
            <Link to="/snake">S</Link> |
            <Link to="/hanoi">HN</Link> |
            <Link to="/memory">M</Link> |
            <Link to="/conveyor">C</Link> |
            <Link to="/tictac">Tic</Link> |
            <Link to="/higherlower">HL</Link>
          </div>
        </div>
      </header>
      
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/snake" element={<Snake />} />
          <Route path="/hanoi" element={<Hanoi />} />
          <Route path="/memory" element={<Memory />} />
          <Route path="/conveyor" element={<Conveyor />} />
          <Route path="/tictac" element={<TicTacToe />} />
          <Route path="/higherlower" element={<HigherLower />} />
        </Routes>
      </main>

      <footer>
        FOOOTERRRRR
      </footer>

    </>
  )
}

export default App
