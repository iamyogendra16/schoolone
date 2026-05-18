import React, { useState } from 'react';
import { syllabus } from '../data/schoolData';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import FunctionsIcon from '@mui/icons-material/Functions';
import ScienceIcon from '@mui/icons-material/Science';
import LanguageIcon from '@mui/icons-material/Language';
import PublicIcon from '@mui/icons-material/Public';
import ComputerIcon from '@mui/icons-material/Computer';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import BiotechIcon from '@mui/icons-material/Biotech';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function getSubjectIcon(name) {
  if (name.includes('Math')) return <FunctionsIcon sx={{ fontSize: 22, color: '#1d4ed8' }} />;
  if (name.includes('Physics')) return <ElectricBoltIcon sx={{ fontSize: 22, color: '#059669' }} />;
  if (name.includes('Chem')) return <ScienceIcon sx={{ fontSize: 22, color: '#7c3aed' }} />;
  if (name.includes('Bio')) return <BiotechIcon sx={{ fontSize: 22, color: '#059669' }} />;
  if (name.includes('English')) return <LanguageIcon sx={{ fontSize: 22, color: '#db2777' }} />;
  if (name.includes('Social')) return <PublicIcon sx={{ fontSize: 22, color: '#d97706' }} />;
  if (name.includes('Computer')) return <ComputerIcon sx={{ fontSize: 22, color: '#0891b2' }} />;
  return <MenuBookIcon sx={{ fontSize: 22, color: '#374151' }} />;
}

export default function Syllabus() {
  const [activeClass, setActiveClass] = useState(syllabus[0].class);
  const [openSubject, setOpenSubject] = useState(null);

  const classData = syllabus.find(s => s.class === activeClass);

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><MenuBookIcon sx={{ fontSize: 13 }} /> Curriculum</p>
          <h1 className="page-hero-title">Subject Syllabus</h1>
          <p className="page-hero-sub">CBSE prescribed syllabus for all subjects and classes</p>
        </div>
      </div>

      <div className="page-container">
        <div className="tab-bar animate-up">
          {syllabus.map(s => (
            <button key={s.class} className={`tab-btn ${activeClass === s.class ? 'active' : ''}`} onClick={() => { setActiveClass(s.class); setOpenSubject(null); }}>
              {s.class}
            </button>
          ))}
        </div>

        <div className="animate-up d1" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' }}>
          {classData?.subjects.map((subject, i) => (
            <div key={i} className="card syllabus-subject" style={{ border: openSubject === i ? '1px solid var(--accent)' : '1px solid var(--border)', boxShadow: openSubject === i ? 'var(--shadow-sm)' : 'none' }}>
              <div className="syllabus-header" onClick={() => setOpenSubject(openSubject === i ? null : i)}>
                <div className="subject-icon-box">{getSubjectIcon(subject.name)}</div>
                <div style={{ flex: 1 }}>
                  <p className="subject-name-text">{subject.name}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{subject.topics.length} Topics Covered</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-blue">{subject.topics.length} Topics</span>
                  {openSubject === i
                    ? <ExpandLessIcon sx={{ fontSize: 20, color: 'var(--accent)' }} />
                    : <ExpandMoreIcon sx={{ fontSize: 20, color: 'var(--text-muted)' }} />
                  }
                </div>
              </div>

              {openSubject === i && (
                <div className="syllabus-topics animate-up">
                  <div className="topics-grid">
                    {subject.topics.map((topic, j) => (
                      <div key={j} className="topic-pill">
                        <span className="topic-num">{j + 1}</span>
                        <span className="topic-text">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card animate-up d2" style={{ padding: '1rem 1.4rem', display: 'flex', gap: '10px', alignItems: 'flex-start', background: '#eff6ff', border: '1px solid #bfdbfe' }}>
          <InfoOutlinedIcon sx={{ fontSize: 20, color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <p style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--accent)', marginBottom: '3px' }}>CBSE Prescribed Syllabus</p>
            <p style={{ fontSize: '0.8rem', color: '#1e40af', lineHeight: '1.6' }}>
              Syllabus is as prescribed by CBSE for session 2024-25. For complete and updated syllabus, visit the official CBSE website or contact the school office.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .syllabus-subject { padding: 0; overflow: hidden; cursor: pointer; transition: var(--transition); }
        .syllabus-subject:hover { box-shadow: var(--shadow-sm); }
        .syllabus-header { display: flex; align-items: center; gap: 14px; padding: 1rem 1.4rem; }
        .subject-icon-box { width: 44px; height: 44px; background: var(--bg-main); border: 1px solid var(--border); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .subject-name-text { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 2px; }
        .syllabus-topics { padding: 0 1.4rem 1.4rem; border-top: 1px solid var(--border); padding-top: 1.2rem; }
        .topics-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(185px, 1fr)); gap: 8px; }
        .topic-pill { display: flex; align-items: center; gap: 8px; padding: 7px 10px; background: var(--bg-main); border: 1px solid var(--border); border-radius: var(--radius-xs); transition: var(--transition); }
        .topic-pill:hover { border-color: var(--accent); background: var(--accent-subtle); }
        .topic-num { width: 20px; height: 20px; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; flex-shrink: 0; }
        .topic-text { font-size: 0.8rem; color: var(--text-secondary); }
      `}</style>
    </div>
  );
}
