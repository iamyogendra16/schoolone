import React, { useState } from 'react';
import { teachers } from '../data/schoolData';

import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import FilterListIcon from '@mui/icons-material/FilterList';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import WorkIcon from '@mui/icons-material/Work';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const roles = ['All', 'Principal', 'Vice Principal', 'Senior Teacher', 'Teacher', 'PET'];

const roleColors = {
  'Principal':       { bg: '#fef3c7', color: '#92400e', border: '#fde68a' },
  'Vice Principal':  { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  'Senior Teacher':  { bg: '#ecfdf5', color: '#065f46', border: '#a7f3d0' },
  'Teacher':         { bg: '#f5f3ff', color: '#5b21b6', border: '#ddd6fe' },
  'PET':             { bg: '#fff1f2', color: '#9f1239', border: '#fecdd3' },
};

const avatarColors = [
  '#1d4ed8','#7c3aed','#065f46','#92400e','#9f1239',
  '#1e40af','#6d28d9','#047857','#b45309','#be123c',
];

export default function Teachers() {
  const [activeRole, setActiveRole] = useState('All');

  const filtered = activeRole === 'All'
    ? teachers
    : teachers.filter(t => t.role === activeRole);

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><PeopleAltIcon sx={{ fontSize: 13 }} /> Faculty</p>
          <h1 className="page-hero-title">Our Teachers</h1>
          <p className="page-hero-sub">Meet our dedicated and experienced team of educators</p>
        </div>
      </div>

      <div className="page-container">

        {/* Stats */}
        <div className="card teacher-stats-row animate-up" style={{ marginBottom: '1.5rem' }}>
          {[
            { label: 'Total Teachers',      value: teachers.length, Icon: PeopleAltIcon, color: '#1d4ed8', bg: '#eff6ff' },
            { label: "With Master's Degree", value: '38',            Icon: SchoolIcon,    color: '#059669', bg: '#ecfdf5' },
            { label: 'Avg. Experience',      value: '12 yrs',        Icon: EmojiEventsIcon, color: '#d97706', bg: '#fffbeb' },
            { label: 'Ph.D. Holders',        value: '3',             Icon: StarIcon,      color: '#7c3aed', bg: '#f5f3ff' },
          ].map((s, i) => (
            <div key={i} className="tstat-item">
              <div className="tstat-icon" style={{ background: s.bg }}>
                <s.Icon sx={{ fontSize: 20, color: s.color }} />
              </div>
              <div>
                <p className="tstat-value" style={{ color: s.color }}>{s.value}</p>
                <p className="tstat-label">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="tab-bar animate-up d1" style={{ marginBottom: '1.5rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '4px' }}>
            <FilterListIcon sx={{ fontSize: 16 }} /> Filter:
          </span>
          {roles.map(role => (
            <button key={role} className={`tab-btn ${activeRole === role ? 'active' : ''}`} onClick={() => setActiveRole(role)}>
              {role}
            </button>
          ))}
        </div>

        {/* Teachers Grid */}
        <div className="teachers-grid animate-up d2">
          {filtered.map((teacher, i) => {
            const rc = roleColors[teacher.role] || roleColors['Teacher'];
            const avColor = avatarColors[i % avatarColors.length];
            return (
              <div key={teacher.id} className="card teacher-card">
                {(teacher.role === 'Principal' || teacher.role === 'Vice Principal') && (
                  <div className="teacher-featured-strip">
                    <EmojiEventsIcon sx={{ fontSize: 13 }} />
                    {teacher.role}
                  </div>
                )}
                <div className="teacher-card-top">
                  <div className="teacher-ava" style={{ background: avColor }}>
                    {teacher.avatar}
                  </div>
                  <span className="teacher-role-chip" style={{ background: rc.bg, color: rc.color, border: `1px solid ${rc.border}` }}>
                    {teacher.role}
                  </span>
                </div>
                <div className="teacher-card-body">
                  <h3 className="teacher-name">{teacher.name}</h3>
                  <div className="teacher-info-row">
                    <WorkIcon sx={{ fontSize: 14, color: 'var(--accent)', flexShrink: 0 }} />
                    <span>{teacher.subject}</span>
                  </div>
                  <div className="teacher-info-row">
                    <SchoolIcon sx={{ fontSize: 14, color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span>{teacher.education}</span>
                  </div>
                  <div className="teacher-info-row">
                    <StarIcon sx={{ fontSize: 14, color: '#d97706', flexShrink: 0 }} />
                    <span>{teacher.experience} experience</span>
                  </div>
                  <div className="teacher-info-row">
                    <EmailIcon sx={{ fontSize: 14, color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.72rem', wordBreak: 'break-all' }}>{teacher.email}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .teacher-stats-row {
          display: grid; grid-template-columns: repeat(4, 1fr);
          padding: 0;
        }
        .tstat-item {
          display: flex; align-items: center; gap: 14px;
          padding: 1.2rem 1.5rem;
          border-right: 1px solid var(--border);
        }
        .tstat-item:last-child { border-right: none; }
        .tstat-icon { width: 40px; height: 40px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .tstat-value { font-size: 1.3rem; font-weight: 800; line-height: 1; margin-bottom: 2px; }
        .tstat-label { font-size: 0.73rem; color: var(--text-muted); font-weight: 500; }

        .teachers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 1.25rem;
        }

        .teacher-card { padding: 0; overflow: hidden; position: relative; transition: var(--transition); }
        .teacher-card:hover { border-color: var(--accent); transform: translateY(-3px); box-shadow: var(--shadow-md); }

        .teacher-featured-strip {
          position: absolute; top: 0; right: 0;
          display: flex; align-items: center; gap: 4px;
          padding: 4px 10px;
          background: var(--primary); color: white;
          font-size: 0.68rem; font-weight: 700;
          border-radius: 0 var(--radius-md) 0 var(--radius-sm);
        }

        .teacher-card-top {
          display: flex; flex-direction: column; align-items: center;
          padding: 1.8rem 1.5rem 1.2rem;
          background: #f9fafb;
          border-bottom: 1px solid var(--border);
          gap: 0.8rem;
        }

        .teacher-ava {
          width: 72px; height: 72px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Inter', sans-serif; font-size: 1.3rem; font-weight: 700;
          color: white;
        }

        .teacher-role-chip {
          display: inline-block; padding: 3px 12px;
          border-radius: 50px; font-size: 0.72rem; font-weight: 600;
        }

        .teacher-card-body { padding: 1.2rem; display: flex; flex-direction: column; gap: 6px; }

        .teacher-name { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; text-align: center; }

        .teacher-info-row {
          display: flex; align-items: flex-start; gap: 8px;
          font-size: 0.8rem; color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .teacher-stats-row { grid-template-columns: repeat(2, 1fr); }
          .tstat-item:nth-child(2) { border-right: none; }
          .tstat-item:nth-child(4) { border-right: none; }
          .tstat-item:nth-child(3) { border-right: 1px solid var(--border); }
        }
      `}</style>
    </div>
  );
}
