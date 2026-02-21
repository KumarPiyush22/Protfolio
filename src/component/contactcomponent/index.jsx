import React from 'react'
import "./style.css"
const ContactComponent = () => {
  return (
    <>
      <section className="contact-bg">
        <div className="container">
            <h2>Contact me</h2>
            <div className='d-flex align-items-center gap-3 inf-bg'>
                <i class="bi bi-telephone-fill"></i>
                <p>+91-7008807284</p>
            </div>
            <div className='d-flex align-items-center gap-3 inf-bg'>
                <i class="bi bi-envelope-fill"></i>
                <p>pyushnaik5@gmail.com</p>
            </div>
            <div className='d-flex align-items-center gap-3 inf-bg'>
                <i class="bi bi-browser-edge"></i>
                <p>piyush.me</p>
            </div>
            <div className='d-flex align-items-center gap-3 inf-bg'>
                <i class="bi bi-geo-alt-fill"></i>
                <p>Durlaga,JSG <br />Odisha, India, 768204</p>
            </div>
        </div>
      </section>
    </>
  )
}

export default ContactComponent
