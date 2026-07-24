import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import JobSeekerPage from './pages/JobSeekerPage'
import EmployerAdminPage from './pages/EmployerAdminPage'


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<JobSeekerPage />} />
          <Route path="/admin" element={<EmployerAdminPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App