import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './components/About'
import Contact from './components/Contact'
import Skill from './components/Skill'
import Projects from './components/Projects'
import WorkExperience from './components/WorkExprence'
function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#111111] pt-24">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/Skill' element={<Skill />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/work-experience' element={<WorkExperience />} />
        </Routes>
      </main>
    </>
  );
}

export default App;



