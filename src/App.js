import React from 'react'
import Header from './Header'
import { Route,Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Education from './Pages/Education/Education'
import Skills from './Pages/Skills/Skills'
import Project from './Pages/Project/Project'
import Contact from './Pages/Contact/Contact'
import Footer from './Footer'


export const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>  
        <Route path="/about" element={<About />}></Route>  
        <Route path="/education" element={<Education />}></Route>  
        <Route path="/skills" element={<Skills />}></Route>  
        <Route path="/projects" element={<Project />}></Route>  
        <Route path="/contact" element={<Contact />}></Route>  
      </Routes>
      <Footer />
    </div>
  )
}

