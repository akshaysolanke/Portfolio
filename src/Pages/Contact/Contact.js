import React from 'react'
import "./contact.css"

const Contact = () => {
  return (
    <div className='a-contact'>
      <div className="myform">
        <h2>Conatact Me..</h2>
        <form action="" method='POST' className='a-form'>
          <div className="formbox">
            <label><span style={{color:"red"}}>*</span> Name</label><br />
            <input type="text" placeholder='Enter your name' name="name" required/><br />
            <label><span style={{color:"red"}}>*</span> Email</label><br />
            <input type="email" placeholder='Enter your email' name="email"  required/><br />
            <label><span style={{color:"red"}}>*</span> Message</label><br />
            <textarea name="message" type="text" id="" rows={5} required></textarea><br />
            <button type='submit'>send</button>
            <div className="email">
              <a href="mailto:akshayashoksolanke@gmail.com">Email id - <span>akshayashoksolanke@gmail.com</span></a>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center"}} className="contact">
                <a href="tel:+8010248192">Contact No - <span>8010248192</span></a>
                <a href="tel:+7385048192"><span>,7385048192</span></a>
                </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Contact
