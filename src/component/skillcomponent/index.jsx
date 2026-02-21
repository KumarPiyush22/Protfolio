import React from 'react'
import "./style.css"
import ProductDesign from "../../Assets/product-design.png"
import UiUx from "../../Assets/uiux-design.png"
import InteractiveDesign from "../../Assets/interactive-design.png"
import SkillImg from "../../Assets/Development-skill.png"
const SkillComponent = () => {
  return (
    <div>
      <section className='skill-bg'>
        <div className="container">
            <div className='d-flex align-items-end skill-heading'>
                <h2 className='mb-0'>Skills</h2>
                <img src={SkillImg} alt="Skill" className='img-fluid'/>
            </div>
            <p>I am passionate about building clean, responsive, and user-friendly web applications. With a strong foundation in frontend development and a growing interest in design thinking, I continuously explore new tools and technologies to improve my craft. I focus on combining creativity with functionality to create impactful digital experiences.</p>
            <div className="row mt-5">
                <div className="col-md-4">
                    <div>
                        <img src={ProductDesign} alt="" className='img-fluid'/>
                        <h3>Product Design</h3>
                        <p>I approach product design with user needs and functionality in mind, aiming to create interfaces that are intuitive and aesthetically pleasing. I enjoy working on wireframes, user flows, and translating ideas into functional UI components.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div>
                        <img src={UiUx} alt="" className='img-fluid'/>
                        <h3>UX/UI Design</h3>
                        <p>With a keen eye for detail, I work on developing engaging and accessible user interfaces. I use tools like Figma for prototyping and follow modern design principles to ensure a smooth user experience across devices.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div>
                        <img src={InteractiveDesign} alt="" className='img-fluid'/>
                        <h3>Interactive Design</h3>
                        <p>I build responsive, dynamic websites using technologies like React.js, CSS3, and JavaScript. I focus on delivering interactive experiences that not only look good but also perform efficiently.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  )
}

export default SkillComponent
