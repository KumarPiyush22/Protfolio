import React from 'react'
import HomeComponent from '../../component/Homecomponent'
import AboutComponent from "../../component/Aboutcomponent"
import SkillComponent from "../../component/skillcomponent"
import EducationComponent from '../../component/Educationcomponent'
import ExperienceComponent from '../../component/Experiencecomponent'
import ContactComponent from '../../component/contactcomponent'
const HomePage = () => {
  return (
    <div>
      <HomeComponent/>
      <AboutComponent/>
      <SkillComponent/>
      <EducationComponent/>
      <ExperienceComponent/>
      <ContactComponent/>
    </div>
  )
}

export default HomePage