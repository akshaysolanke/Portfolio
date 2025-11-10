import React from 'react'
import "./project.css"

const Project = () => {
  return (
    <article>
      <div className="container">
        <h2 style={{color:"#35D7F0", display:"flex",justifyContent:"center",padding:"30px 0px"}}>My Projects..</h2>
        <div className="row">
          { projectset.map((project,index) => (
          <div className="col-12 col-md-6" key={index}>
            <div className="probox">
               <div className="proimgbox">
                <img src={project.imge} alt="" />
               </div>
               <h5>{project.title}</h5>
               <a href={project.link} target='_blank'rel="noreferrer">See live project</a>
               <a href={project.github} target='_blank'rel="noreferrer">see code</a>
            </div>
          </div>

         ))}
        </div>
      </div>
    </article>
  )
}

const projectset = [

    {imge:"./images/laundy.png",title:"Laundry Management System",link:"https://rutujadrycleaners.netlify.app/",github:"https://github.com/akshaysolanke/LaundryManagementSystem"},
    {imge:"./images/acko.png",title:"Acko Car Insurance",link:"https://ackoclonesolanke.netlify.app/?",github:"https://github.com/akshaysolanke/ackoclone"},
    {imge:"./images/amazon.png",title:"Amazon Simple Clone",link:"https://amazon-pagesolanke.netlify.app/",github:"https://github.com/akshaysolanke/Amazon-page"},
    {imge:"./images/CET.png",title:"CET Portal clone",link:"https://solankecetportal.netlify.app/#",github:"https://github.com/akshaysolanke/SBIClone"}

]

export default Project
