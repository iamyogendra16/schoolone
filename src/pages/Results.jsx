import React from 'react';
import { schoolResults } from '../data/schoolData';
import BarChartIcon from '@mui/icons-material/BarChart';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import StarIcon from '@mui/icons-material/Star';

export default function Results() {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><BarChartIcon sx={{ fontSize: 13 }} /> Academic Results</p>
          <h1 className="page-hero-title">School Results</h1>
          <p className="page-hero-sub">Celebrating our achievers and their outstanding performance</p>
        </div>
      </div>

      <div className="page-container">

        {schoolResults.map((result, ri) => (
          <div key={ri} style={{ marginBottom: '2.5rem' }}>
            {/* Result Summary */}
            <div className="card card-lg result-header-card animate-up">
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '56px', height: '56px', background: '#fffbeb', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <EmojiEventsIcon sx={{ fontSize: 28, color: '#d97706' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '3px' }}>{result.board}</h2>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Academic Year: {result.year}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '2rem', fontWeight: 800, color: '#059669', lineHeight: 1 }}>{result.passPercentage}%</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>Pass Rate</p>
                </div>
              </div>
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <div className="progress-wrap">
                  <div className="progress-fill" style={{ width: `${result.passPercentage}%`, background: '#059669' }} />
                </div>
              </div>
            </div>

            {/* Toppers */}
            <div className="grid-3 animate-up d1">
              {result.toppers.map((topper, i) => (
                <div key={i} className={`card toppers-card rank-${i + 1}`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                    {i === 0 && <span className="badge badge-gold"><StarIcon sx={{ fontSize: 11 }} /> School Topper</span>}
                  </div>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: i === 0 ? '#fffbeb' : i === 1 ? '#f9fafb' : '#fff7ed', border: `2px solid ${i === 0 ? '#fde68a' : i === 1 ? '#e5e7eb' : '#fed7aa'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.8rem', fontSize: '1.2rem', fontWeight: 700, color: i === 0 ? '#92400e' : i === 1 ? '#374151' : '#9a3412', fontFamily: 'Inter' }}>
                    {topper.name.charAt(0)}
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center', marginBottom: '0.6rem' }}>{topper.name}</h3>
                  <div style={{ textAlign: 'center', padding: '0.8rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>{topper.score}</p>
                    <p style={{ fontSize: '1.3rem', fontWeight: 800, color: i === 0 ? '#d97706' : 'var(--accent)' }}>{topper.percentage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Achievements */}
        <div className="card card-lg animate-up" style={{ padding: '1.5rem 2rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <WorkspacePremiumIcon sx={{ fontSize: 20, color: '#d97706' }} /> Overall Achievements
          </p>
          <div className="grid-3">
            {[
              { label: 'Class X Pass Rate',   value: '98.5%', color: '#059669', bg: '#ecfdf5' },
              { label: 'Class XII Pass Rate',  value: '97.8%', color: '#1d4ed8', bg: '#eff6ff' },
              { label: 'State Rank Holders',   value: '5',     color: '#7c3aed', bg: '#f5f3ff' },
              { label: 'Students Above 90%',   value: '45+',   color: '#d97706', bg: '#fffbeb' },
              { label: 'Full Marks in Maths',  value: '8',     color: '#0891b2', bg: '#ecfeff' },
              { label: 'Merit Certificates',   value: '120+',  color: '#db2777', bg: '#fdf2f8' },
            ].map((a, i) => (
              <div key={i} style={{ padding: '1rem 1.2rem', background: a.bg, border: `1px solid ${a.bg}`, borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: a.color, lineHeight: 1, marginBottom: '3px' }}>{a.value}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{a.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .result-header-card { padding: 1.5rem; margin-bottom: 1.25rem; }
        .toppers-card { padding: 1.5rem; text-align: center; transition: var(--transition); }
        .toppers-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
        .rank-1 { border-color: #fde68a; }
        .rank-2 { border-color: #e5e7eb; }
        .rank-3 { border-color: #fed7aa; }
      `}</style>
    </div>
  );
}
