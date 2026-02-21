import { BrowserRouter,Routes,Route } from 'react-router-dom'
import HomePage from "./pages/Home/index"
import About from "./pages/About/index"
import Contact from "./pages/contact/index"
import Education from "./pages/Education/index"
import Experience from "./pages/Experience/index"
import Skill from "./pages/skill/index"
import Navbar from './component/Navbar'
const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/education" element={<Education/>}/>
        <Route path="/experience" element={<Experience/>}/>
        <Route path="/skill" element={<Skill/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App;
