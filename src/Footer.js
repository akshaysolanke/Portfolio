import React from 'react'
import './footer.css'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { MdLocalPostOffice } from "react-icons/md";

const Footer = () => {

    const messageIcon = () =>{
        window.location.href='mailto:akshayashoksolanke@gmail.com'
    }

  return (
   <footer>
    <div className="box">
        <div className="top">
            <div className="contentbox">
                <a href="https://github.com/akshaysolanke" target='_blank'rel="noreferrer"><FaGithub color='#0D6EFD'/></a>
                <a href="https://www.linkedin.com/in/akshay-solanke-4250352a8/" target='_blank'rel="noreferrer"><FaLinkedin color='#0DCAF0'/></a>
                <a href="https://www.instagram.com/akshay_solanke_003?igsh=MnRtc2FtYm5rejNu" target='_blank'rel="noreferrer"><FaInstagram color='red'/></a>   
                <MdLocalPostOffice className='mt-2' color='#FFC107' onClick={messageIcon} style={{fontSize:"36px"}}/>
            </div>
        </div>
        <div className="bottom">
            <span>© 2025 Akshay Solanke | All Rights Reserved</span>
        </div>
    </div>
   </footer>
  )
}

export default Footer
