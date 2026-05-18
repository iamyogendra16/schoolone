import React from 'react';
import { studentCouncil } from '../data/schoolData';

import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import ClassIcon from '@mui/icons-material/Class';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const avatarColors = ['#1d4ed8','#7c3aed','#0891b2','#db2777','#059669','#d97706'];

export default function StudentCouncil() {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><EmojiEventsIcon sx={{ fontSize: 13 }} /> Leadership</p>
          <h1 className="page-hero-title">Student Council 2024-25</h1>
          <p className="page-hero-sub">Elected by students, guided by values</p>
        </div>
      </div>

      <div className="page-container">

        {/* Banner */}
        <div className="card card-lg council-banner animate-up" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1, flexWrap: 'wrap' }}>
            <WorkspacePremiumIcon sx={{ fontSize: 48, color: '#d97706' }} />
            <div>
              <h2 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                Student Council 2024-25
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Representing the voice of 1200+ students at Sunrise Public School
              </p>
            </div>
          </div>
          <div className="council-banner-stats">
            {[
              { value: studentCouncil.length, label: 'Members' },
              { value: '6', label: 'Portfolios' },
              { value: '1200+', label: 'Represented' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '0 1.5rem', borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                <p style={{ fontFamily: 'Inter', fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Captains */}
        <div className="section-header animate-up d1">
          <div className="section-label"><StarIcon sx={{ fontSize: 12 }} /> Leadership</div>
          <h2 className="section-title">School <span style={{ color: 'var(--accent)' }}>Captains</span></h2>
          <div className="section-divider" />
        </div>

        <div className="grid-2 animate-up d2" style={{ marginBottom: '2.5rem' }}>
          {studentCouncil.slice(0, 2).map((member, i) => (
            <div key={member.id} className="card card-lg captain-card">
              <div className="captain-header">
                <EmojiEventsIcon sx={{ fontSize: 32, color: '#d97706' }} />
                <span className="badge badge-gold">{member.role}</span>
              </div>
              <div className="captain-ava" style={{ background: avatarColors[i] }}>
                {member.avatar}
              </div>
              <h3 className="captain-name">{member.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '1rem' }}>
                <ClassIcon sx={{ fontSize: 15, color: 'var(--text-muted)' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{member.class}</span>
              </div>
              <div className="captain-achievement">
                <WorkspacePremiumIcon sx={{ fontSize: 16, color: '#d97706', flexShrink: 0 }} />
                <span>{member.achievement}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Other Members */}
        <div className="section-header animate-up">
          <div className="section-label"><EmojiEventsIcon sx={{ fontSize: 12 }} /> Council Members</div>
          <h2 className="section-title">Council <span style={{ color: 'var(--accent)' }}>Members</span></h2>
          <div className="section-divider" />
        </div>

        <div className="grid-2 animate-up d1" style={{ marginBottom: '2rem' }}>
          {studentCouncil.slice(2).map((member, i) => (
            <div key={member.id} className="card council-member-row">
              <div className="council-ava" style={{ background: avatarColors[i + 2] }}>{member.avatar}</div>
              <div className="council-member-info">
                <p className="council-member-name">{member.name}</p>
                <span className="badge badge-blue" style={{ marginBottom: '4px', display: 'inline-block' }}>{member.role}</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ClassIcon sx={{ fontSize: 13 }} /> {member.class}
                </p>
              </div>
              <div className="council-achievement">
                <WorkspacePremiumIcon sx={{ fontSize: 14, color: '#d97706' }} />
                <span>{member.achievement}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Oath */}
        <div className="card card-lg animate-up" style={{ padding: '2rem', borderLeft: '4px solid var(--accent)', background: '#eff6ff' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' }}>
            🎖️ Student Council Oath
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.85', fontStyle: 'italic' }}>
            "We, the elected representatives of Sunrise Public School, pledge to uphold the values of honesty, 
            integrity, and respect. We promise to be the voice of every student, work tirelessly for the 
            betterment of our school community, and lead by example in academics, sports, and character."
          </p>
        </div>

      </div>

      <style>{`
        .council-banner { display: flex; align-items: center; justify-content: space-between; padding: 1.8rem 2rem; gap: 1.5rem; flex-wrap: wrap; }
        .council-banner-stats { display: flex; align-items: center; flex-shrink: 0; }

        .captain-card { padding: 2rem; text-align: center; transition: var(--transition); }
        .captain-card:hover { border-color: #d97706; box-shadow: var(--shadow-md); transform: translateY(-3px); }
        .captain-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
        .captain-ava { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Inter'; font-size: 1.5rem; font-weight: 700; color: white; margin: 0 auto 1rem; border: 3px solid #fde68a; }
        .captain-name { font-size: 1.1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.4rem; }
        .captain-achievement { display: flex; align-items: center; gap: 8px; padding: 8px 16px; background: var(--gold-light); border-radius: var(--radius-sm); font-size: 0.8rem; color: #92400e; justify-content: center; }

        .council-member-row { display: flex; align-items: center; gap: 14px; padding: 1rem 1.4rem; transition: var(--transition); }
        .council-member-row:hover { border-color: var(--accent); box-shadow: var(--shadow-xs); }
        .council-ava { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Inter'; font-size: 1rem; font-weight: 700; color: white; flex-shrink: 0; }
        .council-member-info { flex: 1; min-width: 0; }
        .council-member-name { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); margin-bottom: 3px; }
        .council-achievement { display: flex; align-items: flex-start; gap: 5px; font-size: 0.75rem; color: var(--text-secondary); max-width: 200px; text-align: right; flex-shrink: 0; }
      `}</style>
    </div>
  );
}
