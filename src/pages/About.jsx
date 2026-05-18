import React from 'react';
import { schoolInfo } from '../data/schoolData';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import BadgeIcon from '@mui/icons-material/Badge';
import VerifiedIcon from '@mui/icons-material/Verified';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SchoolIcon from '@mui/icons-material/School';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ScienceIcon from '@mui/icons-material/Science';
import ComputerIcon from '@mui/icons-material/Computer';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SportsIcon from '@mui/icons-material/Sports';
import BrushIcon from '@mui/icons-material/Brush';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import VisibilityIcon from '@mui/icons-material/Visibility';
import InfoIcon from '@mui/icons-material/Info';

const identityItems = [
  { label: 'School Name',   value: schoolInfo.name,           Icon: SchoolIcon },
  { label: 'School Code',   value: schoolInfo.code,           Icon: BadgeIcon },
  { label: 'CBSE Code',     value: schoolInfo.cbseCode,       Icon: VerifiedIcon },
  { label: 'Established',   value: schoolInfo.established,    Icon: CalendarTodayIcon },
  { label: 'Affiliation',   value: schoolInfo.type,           Icon: VerifiedIcon },
  { label: 'Timing',        value: schoolInfo.timing.school,  Icon: AccessTimeIcon },
];

const facilities = [
  { Icon: ScienceIcon,       title: 'Science Labs',    desc: 'Physics, Chemistry & Biology' },
  { Icon: ComputerIcon,      title: 'Computer Lab',    desc: 'Latest tech & internet' },
  { Icon: MenuBookIcon,      title: 'Rich Library',    desc: '10,000+ books & e-resources' },
  { Icon: SportsIcon,        title: 'Sports Ground',   desc: 'Cricket, Football, Athletics' },
  { Icon: BrushIcon,         title: 'Art & Music',     desc: 'Creative expression studios' },
  { Icon: DirectionsBusIcon, title: 'Transport',        desc: '15 buses across the city' },
];

export default function About() {
  return (
    <div>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><InfoIcon sx={{ fontSize: 13 }} /> About School</p>
          <h1 className="page-hero-title">{schoolInfo.name}</h1>
          <p className="page-hero-sub">{schoolInfo.tagline}</p>
        </div>
      </div>

      <div className="page-container">

        {/* Identity Grid */}
        <div className="about-identity animate-up" style={{ marginBottom: '2rem' }}>
          <div className="section-header">
            <div className="section-label"><BadgeIcon sx={{ fontSize: 12 }} /> School Identity</div>
            <h2 className="section-title">Key <span style={{ color: 'var(--accent)' }}>Information</span></h2>
            <div className="section-divider" />
          </div>
          <div className="grid-3">
            {identityItems.map((item, i) => (
              <div key={i} className="card identity-item animate-up" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="identity-icon-wrap">
                  <item.Icon sx={{ fontSize: 20, color: 'var(--accent)' }} />
                </div>
                <div>
                  <p className="identity-label">{item.label}</p>
                  <p className="identity-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About + Vision/Mission */}
        <div className="grid-2 animate-up d2" style={{ marginBottom: '2.5rem', alignItems: 'start' }}>
          <div className="card card-lg" style={{ padding: '2rem' }}>
            <div className="section-label" style={{ marginBottom: '0.8rem' }}><InfoIcon sx={{ fontSize: 12 }} /> Our Story</div>
            <h2 className="section-title">Who <span style={{ color: 'var(--accent)' }}>We Are</span></h2>
            <div className="section-divider" />
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.85', marginBottom: '1.5rem', marginTop: '0.5rem' }}>
              {schoolInfo.about}
            </p>
            <div className="address-box">
              <LocationOnIcon sx={{ fontSize: 18, color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '3px' }}>School Address</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{schoolInfo.address.full}</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card card-lg" style={{ padding: '1.8rem', borderLeft: '3px solid var(--accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.8rem' }}>
                <VisibilityIcon sx={{ fontSize: 20, color: 'var(--accent)' }} />
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Our Vision</p>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>{schoolInfo.vision}</p>
            </div>
            <div className="card card-lg" style={{ padding: '1.8rem', borderLeft: '3px solid #059669' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.8rem' }}>
                <TrackChangesIcon sx={{ fontSize: 20, color: '#059669' }} />
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Our Mission</p>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>{schoolInfo.mission}</p>
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="section-header animate-up">
            <div className="section-label"><ScienceIcon sx={{ fontSize: 12 }} /> Infrastructure</div>
            <h2 className="section-title">Our <span style={{ color: 'var(--accent)' }}>Facilities</span></h2>
            <div className="section-divider" />
          </div>
          <div className="grid-3">
            {facilities.map((f, i) => (
              <div key={i} className="card facility-card animate-up" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="facility-icon-wrap">
                  <f.Icon sx={{ fontSize: 24, color: 'var(--accent)' }} />
                </div>
                <h3 className="facility-title">{f.title}</h3>
                <p className="facility-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Principal + Prayer */}
        <div className="grid-2 animate-up" style={{ marginBottom: '0', alignItems: 'start' }}>
          <div className="card card-lg" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '1.2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--accent-subtle)', border: '2px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SchoolIcon sx={{ fontSize: 22, color: 'var(--accent)' }} />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Dr. Rajesh Kumar Sharma</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Principal</p>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.85', fontStyle: 'italic', borderLeft: '3px solid var(--accent)', paddingLeft: '1rem' }}>
              "{schoolInfo.principalMessage}"
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card card-lg" style={{ padding: '1.5rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' }}>🙏 School Prayer</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.8', fontStyle: 'italic' }}>{schoolInfo.prayer}</p>
            </div>
            <div className="card card-lg" style={{ padding: '1.5rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.8rem' }}>💡 Thought of the Day</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.8', fontStyle: 'italic' }}>"{schoolInfo.motivationalThought}"</p>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .identity-item { display: flex; align-items: center; gap: 14px; padding: 1.2rem 1.4rem; transition: var(--transition); }
        .identity-item:hover { border-color: var(--accent); box-shadow: var(--shadow-sm); }
        .identity-icon-wrap { width: 40px; height: 40px; background: var(--accent-subtle); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .identity-label { font-size: 0.7rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 3px; }
        .identity-value { font-size: 0.875rem; font-weight: 600; color: var(--text-primary); }
        .address-box { display: flex; align-items: flex-start; gap: 10px; padding: 1rem 1.2rem; background: var(--accent-subtle); border: 1px solid #bfdbfe; border-radius: var(--radius-sm); }
        .facility-card { padding: 1.5rem; text-align: center; transition: var(--transition); }
        .facility-card:hover { border-color: var(--accent); transform: translateY(-3px); box-shadow: var(--shadow-md); }
        .facility-icon-wrap { width: 52px; height: 52px; background: var(--accent-subtle); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; }
        .facility-title { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 5px; }
        .facility-desc { font-size: 0.8rem; color: var(--text-muted); }
      `}</style>
    </div>
  );
}
