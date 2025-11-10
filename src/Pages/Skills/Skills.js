import React from 'react'
import "./Skill.css"

const Skills = () => {
  return (
    <div>
     <div className="container">
        <h1>My Skills Includes..</h1>
        <div className="row mt-2 mb-4">
          {skillSet.map((skills,index)=>(
            <div className="col-12 col-md-3 mt-5 a-respond" key={index}>
            <div className="skillbox">
                <img src={skills.icon} alt="" />
            </div>
          </div>
        ))}
        </div>
     </div>
    </div>
  )
}

const skillSet =[
    {icon:"./images/html.png"},
    {icon:"./images/css.png"},
    {icon:"./images/bootstrap.png"},
    {icon:"./images/javascript.png"},
    {icon:"./images/react.png"},
    {icon:"./images/java.png"},
    {icon:"./images/python.png"},
    {icon:"./images/sql.png"},
    {icon:"./images/git.png"}
 ];

export default Skills
