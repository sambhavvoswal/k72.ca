import React from 'react'
import {Link, Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'

const App = () => {
  return (
    <div className='text-white'>
      {/* <Link className='text-blue-500 mr-5 text-6xl' to='/'>Home</Link>
      <Link className='text-blue-500 mr-5 text-6xl' to='/agence'>Agence</Link>
      <Link className='text-blue-500 mr-5 text-6xl' to='/projects'>Projects</Link> */}
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/agence' element={<Agence />}></Route>
        <Route path='/projects' element={<Projects />}></Route>
      </Routes>
    </div>
  )
}

export default App