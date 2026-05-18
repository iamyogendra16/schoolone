import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Home from './pages/Home';
import About from './pages/About';
import Teachers from './pages/Teachers';
import Students from './pages/Students';
import StudentCouncil from './pages/StudentCouncil';
import Timetable from './pages/Timetable';
import Results from './pages/Results';
import Admission from './pages/Admission';
import Fees from './pages/Fees';
import AcademicCalendar from './pages/AcademicCalendar';
import Syllabus from './pages/Syllabus';
import Rules from './pages/Rules';
import DressCode from './pages/DressCode';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="app-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content">
          <Header onMenuToggle={() => setSidebarOpen(prev => !prev)} />
          <Routes>
            <Route path="/"                  element={<Home />} />
            <Route path="/about"             element={<About />} />
            <Route path="/teachers"          element={<Teachers />} />
            <Route path="/students"          element={<Students />} />
            <Route path="/student-council"   element={<StudentCouncil />} />
            <Route path="/timetable"         element={<Timetable />} />
            <Route path="/results"           element={<Results />} />
            <Route path="/admission"         element={<Admission />} />
            <Route path="/fees"              element={<Fees />} />
            <Route path="/academic-calendar" element={<AcademicCalendar />} />
            <Route path="/syllabus"          element={<Syllabus />} />
            <Route path="/rules"             element={<Rules />} />
            <Route path="/dress-code"        element={<DressCode />} />
            <Route path="/gallery"           element={<Gallery />} />
            <Route path="/contact"           element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
