import React from 'react'
import './App.css'
import Navbar from './Portfolio/Navbar'
import Home from './Portfolio/Home'
import Skill from './Portfolio/Skill'
import About from './Portfolio/About'
import Project from './Portfolio/Project'
function App() {

  return (
    //fragments
    <>
    <div><Navbar/></div>
    <div><Home/></div>
    <div><Skill/></div>
    <div><About/></div>
    <div><Project/></div>
    </>
  )
}

export default App
