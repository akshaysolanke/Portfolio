import React from 'react'
import "./home.css"
import { useNavigate } from 'react-router-dom'

const Home = () => {

const resumeOpen = () =>{
  window.open("/Solanke_Akshay_Resume.pdf","_blank");
}

const navigate = useNavigate();

const projectPage = () =>{
  navigate("/projects")
}
  return (
    
<div style={{backgroundColor:"#EEEEEE", height:"80vh"}} className='section'>
      <center>
        <div className="a-box">
        <div className="row">
          <div className="col-12 col-lg-7">
            <h1 className='a-h1' style={{color:"#02070a",fontWeight:"700",paddingTop:"50px"}}>Hi, I'm</h1>
            <h1>Akshay Solanke</h1>
            <h6>A passionate Software Engineer & Fullstack Developer.</h6>
            <div className="a-btn">
              <button onClick={projectPage}><span>View My Work</span></button>
              <button onClick={resumeOpen}><span>See My Resume</span></button>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="imgBox">
              <img src="./me.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
      </center>
    </div>
    
  )
}

export default Home
