import React, { useState } from 'react';
import { schoolRules } from '../data/schoolData';
import GavelIcon from '@mui/icons-material/Gavel';
import ShieldIcon from '@mui/icons-material/Shield';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export default function Rules() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><GavelIcon sx={{ fontSize: 13 }} /> Code of Conduct</p>
          <h1 className="page-hero-title">Rules & Discipline</h1>
          <p className="page-hero-sub">Building character, integrity, and responsibility in every student</p>
        </div>
      </div>

      <div className="page-container">

        {/* Banner */}
        <div className="card card-lg animate-up" style={{ padding: '1.8rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem', flex: 1 }}>
            <GavelIcon sx={{ fontSize: 40, color: 'var(--text-muted)' }} />
            <div>
              <h2 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '5px' }}>School Discipline Charter</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '500px' }}>
                Our rules create a positive, productive, and harmonious school environment where every student can thrive.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {[
              { value: schoolRules.length, label: 'Categories' },
              { value: schoolRules.reduce((a, r) => a + r.rules.length, 0), label: 'Total Rules' },
              { value: 'ZERO', label: 'Tolerance' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Category List */}
          <div className="card card-lg animate-up d1" style={{ padding: '0.8rem', height: 'fit-content' }}>
            {schoolRules.map((cat, i) => (
              <button key={i} onClick={() => setActiveCategory(i)} style={{
                display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
                padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
                background: activeCategory === i ? 'var(--accent-subtle)' : 'transparent',
                color: activeCategory === i ? 'var(--accent)' : 'var(--text-secondary)',
                fontFamily: 'Inter', fontSize: '0.85rem', fontWeight: activeCategory === i ? 700 : 500,
                transition: 'var(--transition)', textAlign: 'left', marginBottom: '2px',
              }}>
                <span>{cat.icon}</span>
                <span style={{ flex: 1 }}>{cat.category}</span>
                <span style={{ fontSize: '0.72rem', background: activeCategory === i ? 'var(--accent)' : 'var(--bg-main)', color: activeCategory === i ? 'white' : 'var(--text-muted)', padding: '1px 6px', borderRadius: '50px', fontWeight: 700 }}>{cat.rules.length}</span>
              </button>
            ))}
          </div>

          {/* Rules Panel */}
          <div className="card card-lg animate-up d2" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: '1.6rem' }}>{schoolRules[activeCategory].icon}</span>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', flex: 1 }}>{schoolRules[activeCategory].category}</p>
              <span className="badge badge-blue">{schoolRules[activeCategory].rules.length} Rules</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {schoolRules[activeCategory].rules.map((rule, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '10px 14px', background: 'var(--bg-main)', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border)' }}>
                  <span style={{ width: '24px', height: '24px', background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, flexShrink: 0 }}>{i+1}</span>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5', flex: 1 }}>{rule}</p>
                  <FiberManualRecordIcon sx={{ fontSize: 8, color: '#dc2626', flexShrink: 0, marginTop: '7px' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Anti-Bullying */}
        <div className="card card-lg animate-up" style={{ padding: '2rem', marginBottom: '1.25rem', borderLeft: '4px solid #dc2626' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '1.5rem' }}>
            <ShieldIcon sx={{ fontSize: 36, color: '#dc2626' }} />
            <div>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Anti-Bullying & Anti-Ragging Policy</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Zero tolerance against all forms of bullying, harassment, and ragging</p>
            </div>
          </div>
          <div className="grid-3">
            {[
              { type: 'Physical Bullying', action: 'Immediate suspension and parent meeting', Icon: WarningAmberIcon },
              { type: 'Cyber Bullying', action: 'Expulsion and legal action as per IT Act', Icon: WarningAmberIcon },
              { type: 'Verbal Harassment', action: 'Written warning and counseling session', Icon: WarningAmberIcon },
            ].map((b, i) => (
              <div key={i} style={{ padding: '1.2rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-sm)' }}>
                <b.Icon sx={{ fontSize: 24, color: '#dc2626', marginBottom: '8px', display: 'block' }} />
                <p style={{ fontWeight: 700, fontSize: '0.875rem', color: '#7f1d1d', marginBottom: '4px' }}>{b.type}</p>
                <p style={{ fontSize: '0.78rem', color: '#991b1b' }}>{b.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Parent Role */}
        <div className="card animate-up" style={{ padding: '1.5rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>👨‍👩‍👧 Parent's Role in School Discipline</p>
          <div className="grid-2">
            {['Regularly check and sign your child\'s diary','Attend Parent-Teacher Meetings (PTMs)','Report any bullying or misconduct to school','Ensure your child follows dress code and punctuality','Co-operate with school authorities in disciplinary matters'].map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#059669', flexShrink: 0, marginTop: '1px' }} /> {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
