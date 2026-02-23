import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import RoomSuite from './pages/RoomSuite'
import News from './pages/News'
import Contact from './pages/Contact'
import { Routes, Route } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/roomsuite" element={<RoomSuite />} />
        <Route path='/news' element={<News/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}

export default App
