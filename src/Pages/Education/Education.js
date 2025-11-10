import React from 'react'
import "./education.css"

const Education = () => {
  return (
    <div style={{ backgroundColor: "#e9ebecff"}}>
      <div className="container">
        <h2 style={{display:"flex", alignItems:"center",justifyContent:"center",paddingTop:"70px"}}>Qualifications..</h2>
        <div className="row">
          <div className="col-12 col-lg-4">
            <div className="edubox">
              <h2>B.sc Computer Science</h2>
              <h3>MITACSC-Pune.</h3>
              {/* Affiliated with Savitribai Phule Pune University. */}
              <h4>2022-2025</h4>
              <h5>CGPA - 8.25</h5>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="edubox">
              <h2>HSC</h2>
              <h3>Nutan Mahavidyalaya.</h3>
              <h4>2020-2022</h4>
              <h5>52.33%</h5>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="edubox mb-4">
              <h2>SSC</h2>
              <h3>Lalbahadur Shastri Vidyalaya.</h3>
              <h4>2019-2020</h4>
              <h5>90.80%</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Education
