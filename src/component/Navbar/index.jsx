import { useNavigate } from "react-router-dom";
import SkyySkillLogoImg from "../../Assets/sky_skill-logo.png";
import "./style.css";

export default function NavbarPage() {
  const navigate = useNavigate();
  return (
    <>
      <section className='navbar-bg'>
        <div className="container d-flex justify-content-between align-items-center">
          
          <div className='menu'>
            <ul className='d-flex gap-5 list-unstyled'>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("about")}>About</li>
              <li onClick={() => navigate("skill")}>Skill</li>
              <li onClick={() => navigate("experience")}>Experience</li>
              <li onClick={() => navigate("education")}>Education</li>
              <li onClick={() => navigate("contact")}>Contact</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
