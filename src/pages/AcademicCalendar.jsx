import React from 'react';
import { academicCalendar } from '../data/schoolData';
import EventNoteIcon from '@mui/icons-material/EventNote';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import StarBorderIcon from '@mui/icons-material/StarBorder';

const monthColors = ['#1d4ed8','#7c3aed','#0891b2','#059669','#d97706','#dc2626','#0e7490','#9333ea','#374151','#1d4ed8','#065f46','#b45309'];

export default function AcademicCalendar() {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><EventNoteIcon sx={{ fontSize: 13 }} /> Academic Year 2025-26</p>
          <h1 className="page-hero-title">Academic Calendar</h1>
          <p className="page-hero-sub">Complete schedule of events, holidays, and examinations</p>
        </div>
      </div>

      <div className="page-container">
        {/* Legend */}
        <div className="card animate-up" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Legend:</p>
          {[
            { color: '#d97706', label: 'Examinations' },
            { color: '#059669', label: 'National Events' },
            { color: '#dc2626', label: 'School Events' },
            { color: '#1d4ed8', label: 'Academic' },
            { color: '#7c3aed', label: 'Vacation / Holiday' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <FiberManualRecordIcon sx={{ fontSize: 12, color: l.color }} /> {l.label}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="calendar-grid animate-up d1" style={{ marginBottom: '2rem' }}>
          {academicCalendar.map((month, i) => (
            <div key={i} className="card month-card">
              <div className="month-header" style={{ borderTop: `3px solid ${monthColors[i]}` }}>
                <div className="month-icon-box" style={{ background: monthColors[i] + '15', color: monthColors[i] }}>
                  {getMonthEmoji(month.month)}
                </div>
                <p className="month-name">{month.month}</p>
              </div>
              <div className="month-events">
                {month.events.map((event, j) => (
                  <div key={j} className="event-row">
                    <FiberManualRecordIcon sx={{ fontSize: 8, color: getEventColor(event), flexShrink: 0, marginTop: '5px' }} />
                    <span className="event-text">{event}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Dates */}
        <div className="card card-lg animate-up d2" style={{ padding: '1.8rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <StarBorderIcon sx={{ fontSize: 20, color: '#d97706' }} /> Key Academic Dates at a Glance
          </p>
          <div className="grid-4">
            {[
              { label: 'School Reopens', date: 'April 1, 2025', emoji: '🏫' },
              { label: 'Summer Vacation', date: 'June 1-30, 2025', emoji: '☀️' },
              { label: 'Half Yearly Exam', date: 'Sept 1-15, 2025', emoji: '📝' },
              { label: 'Annual Function', date: 'December 20, 2025', emoji: '🎭' },
              { label: 'Annual Exams', date: 'March 1-20, 2026', emoji: '📋' },
              { label: 'Result Day', date: 'March 30, 2026', emoji: '🏆' },
              { label: 'Independence Day', date: 'August 15, 2025', emoji: '🏳️' },
              { label: 'Republic Day', date: 'January 26, 2026', emoji: '🇮🇳' },
            ].map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.9rem 1rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{d.emoji}</span>
                <div>
                  <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '2px' }}>{d.label}</p>
                  <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)' }}>{d.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .calendar-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.25rem; }
        .month-card { padding: 0; overflow: hidden; transition: var(--transition); }
        .month-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }
        .month-header { display: flex; align-items: center; gap: 10px; padding: 0.9rem 1rem; border-bottom: 1px solid var(--border); }
        .month-icon-box { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
        .month-name { font-size: 0.88rem; font-weight: 700; color: var(--text-primary); }
        .month-events { padding: 0.9rem 1rem; display: flex; flex-direction: column; gap: 7px; }
        .event-row { display: flex; align-items: flex-start; gap: 7px; }
        .event-text { font-size: 0.78rem; color: var(--text-secondary); line-height: 1.4; }
      `}</style>
    </div>
  );
}

function getMonthEmoji(m) {
  const map = { April:'🌸', May:'🌞', June:'☀️', July:'🌧️', August:'🏳️', September:'📚', October:'🍂', November:'🪔', December:'❄️', January:'🎉', February:'📝', March:'🌺' };
  const k = Object.keys(map).find(k => m.includes(k));
  return map[k] || '📅';
}

function getEventColor(event) {
  const e = event.toLowerCase();
  if (e.includes('exam') || e.includes('test')) return '#d97706';
  if (e.includes('day') || e.includes('republic') || e.includes('independence') || e.includes('gandhi')) return '#059669';
  if (e.includes('vacation') || e.includes('holiday') || e.includes('reopen')) return '#7c3aed';
  return '#1d4ed8';
}
