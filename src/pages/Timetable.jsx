import React, { useState } from 'react';
import { schoolTimetable, examTimetable } from '../data/schoolData';

import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const subjectStyles = {
  'Maths':     { bg: '#eff6ff', color: '#1d4ed8' },
  'Physics':   { bg: '#ecfdf5', color: '#065f46' },
  'Chemistry': { bg: '#fdf2f8', color: '#9d174d' },
  'Biology':   { bg: '#f0fdf4', color: '#166534' },
  'English':   { bg: '#f5f3ff', color: '#5b21b6' },
  'Hindi':     { bg: '#fff7ed', color: '#c2410c' },
  'S.Science': { bg: '#fffbeb', color: '#92400e' },
  'Computer':  { bg: '#ecfeff', color: '#0e7490' },
  '—':         { bg: '#f9fafb', color: '#9ca3af' },
};

function getStyle(sub) { return subjectStyles[sub] || { bg: '#f3f4f6', color: '#6b7280' }; }

export default function Timetable() {
  const [activeTab, setActiveTab] = useState('school');

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><CalendarMonthIcon sx={{ fontSize: 13 }} /> Schedule</p>
          <h1 className="page-hero-title">Time Table</h1>
          <p className="page-hero-sub">School schedule and examination timetable for 2024-25</p>
        </div>
      </div>

      <div className="page-container">
        <div className="tab-bar animate-up">
          <button className={`tab-btn ${activeTab === 'school' ? 'active' : ''}`} onClick={() => setActiveTab('school')}>
            <CalendarMonthIcon sx={{ fontSize: 16 }} /> School Time Table
          </button>
          <button className={`tab-btn ${activeTab === 'exam' ? 'active' : ''}`} onClick={() => setActiveTab('exam')}>
            <AssignmentIcon sx={{ fontSize: 16 }} /> Exam Time Table
          </button>
        </div>

        {activeTab === 'school' && (
          <div className="animate-up d1">
            {/* Period Timings */}
            <div className="card" style={{ padding: '1.2rem 1.5rem', marginBottom: '1.25rem' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AccessTimeIcon sx={{ fontSize: 16, color: 'var(--accent)' }} /> Period Timings
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {schoolTimetable.periods.map((p, i) => (
                  <div key={i} style={{
                    padding: '5px 12px', borderRadius: 'var(--radius-xs)',
                    background: (p.period === 'Break' || p.period === 'Lunch') ? '#fffbeb' : '#f9fafb',
                    border: `1px solid ${(p.period === 'Break' || p.period === 'Lunch') ? '#fde68a' : 'var(--border)'}`,
                    textAlign: 'center', minWidth: '80px',
                  }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: (p.period === 'Break' || p.period === 'Lunch') ? '#92400e' : 'var(--text-primary)' }}>{p.period}</p>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{p.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timetable */}
            <div className="card card-lg" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Class X — Weekly Schedule</p>
                <span className="badge badge-blue">Sample</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="school-table" style={{ minWidth: '860px' }}>
                  <thead>
                    <tr>
                      <th style={{ width: '90px' }}>Day</th>
                      {schoolTimetable.periods.map((p, i) => (
                        <th key={i} style={{ textAlign: 'center', background: (p.period === 'Break' || p.period === 'Lunch') ? '#fffbeb' : undefined }}>
                          {p.period}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DAYS.map(day => (
                      <tr key={day}>
                        <td style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>{day}</td>
                        {schoolTimetable.classX[day].map((subject, j) => {
                          const st = getStyle(subject);
                          return (
                            <td key={j} style={{ textAlign: 'center', padding: '8px 6px' }}>
                              <span style={{ display: 'inline-block', padding: '3px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 600, background: st.bg, color: st.color, whiteSpace: 'nowrap' }}>
                                {subject}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'exam' && (
          <div className="animate-up d1">
            {examTimetable.map((exam, ei) => (
              <div key={ei} className="card card-lg" style={{ marginBottom: '1.25rem', overflow: 'hidden' }}>
                <div style={{ padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <AssignmentIcon sx={{ fontSize: 22, color: 'var(--accent)' }} />
                  <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{exam.exam}</p>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="school-table">
                    <thead>
                      <tr><th>Date</th><th>Day</th><th>Subject</th><th>Time</th><th>Classes</th></tr>
                    </thead>
                    <tbody>
                      {exam.schedule.map((row, i) => (
                        <tr key={i}>
                          <td><span className="badge badge-gold">{row.date}</span></td>
                          <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{row.day}</td>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.subject}</td>
                          <td style={{ color: 'var(--text-secondary)' }}>{row.time}</td>
                          <td><span className="badge badge-green">{row.class}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #dc2626', background: '#fef2f2' }}>
              <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#dc2626', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '7px' }}>
                <WarningAmberIcon sx={{ fontSize: 18 }} /> Important Instructions
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  'Students must bring their Admit Card to the examination hall',
                  'No student will be allowed inside after 15 minutes of exam start',
                  'Mobile phones and electronic devices are strictly prohibited',
                  'Students must wear proper school uniform on exam days',
                  'Calculator allowed only where permitted by CBSE',
                ].map((note, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: '#7f1d1d' }}>
                    <CheckCircleOutlineIcon sx={{ fontSize: 16, flexShrink: 0, marginTop: '2px', color: '#dc2626' }} />
                    {note}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
