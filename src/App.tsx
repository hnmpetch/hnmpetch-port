import { ToastContainer } from 'react-toastify'
import './App.css'
import NavBar, { NavJson } from './components/nav'
import HomePage from './pages/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserPage from './pages/UserPage'
import SkillsPage from './pages/SkillsPage'
import ProjectPage from './pages/ProjectPage'
import { JsonBool, JsonEntry, JsonNum, JsonObject } from './components/JsonFormat'
import ContactPage from './pages/ContactPage'
import LiveTimestamp from './components/LiveTimestamps'

function App() {

  return (
    <>
      <NavBar />
      <ToastContainer newestOnTop={true}/>
      <BrowserRouter>
        <pre className='json-viewer min-h-screen'>
          <JsonObject>
            <JsonEntry name="success">
                <JsonBool>true</JsonBool>
            </JsonEntry>
            <JsonEntry name="code">
                <JsonNum>-1</JsonNum>
            </JsonEntry>
            <NavJson />
            <JsonEntry name='data'>

                <Routes>
                  <Route path='/' element={<HomePage />} />
                  <Route path='/profile' element={<UserPage />} />
                  <Route path='/skills' element={<SkillsPage />} />
                  <Route path='/projects' element={<ProjectPage />} />
                  <Route path='/contact' element={<ContactPage />} />
                </Routes>
            </JsonEntry>
            <JsonEntry name="timestamps">{LiveTimestamp()}</JsonEntry>
          </JsonObject>
        </pre>
      </BrowserRouter>
    </>
  )
}

export default App
