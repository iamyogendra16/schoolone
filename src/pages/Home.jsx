import React from 'react';
import { Link } from 'react-router-dom';
import { schoolInfo } from '../data/schoolData';

// MUI Icons
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BadgeIcon from '@mui/icons-material/Badge';
import VerifiedIcon from '@mui/icons-material/Verified';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SchoolIcon from '@mui/icons-material/School';
import StarIcon from '@mui/icons-material/Star';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import BarChartIcon from '@mui/icons-material/BarChart';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const stats = [
  { label: 'Years of Excellence', value: '25+', Icon: EmojiEventsIcon, color: '#d97706', bg: '#fffbeb' },
  { label: 'Expert Faculty',      value: '45+', Icon: PeopleAltIcon,   color: '#1d4ed8', bg: '#eff6ff' },
  { label: 'Students Enrolled',   value: '1200+', Icon: SchoolIcon,    color: '#059669', bg: '#ecfdf5' },
  { label: 'Board Pass Rate',     value: '98.5%', Icon: StarIcon,      color: '#7c3aed', bg: '#f5f3ff' },
];

const quickLinks = [
  { to: '/admission',         Icon: AssignmentIcon,           label: 'Admission 2025-26',    desc: 'Applications Open' },
  { to: '/results',           Icon: BarChartIcon,             label: 'Board Results',         desc: 'View Toppers & Stats' },
  { to: '/timetable',         Icon: CalendarMonthIcon,        label: 'Time Table',            desc: 'School & Exam Schedule' },
  { to: '/teachers',          Icon: PeopleAltIcon,            label: 'Our Faculty',           desc: '45+ Expert Teachers' },
  { to: '/fees',              Icon: AccountBalanceWalletIcon, label: 'Fee Structure',         desc: 'Transparent Pricing' },
  { to: '/contact',           Icon: ContactPhoneIcon,         label: 'Contact Us',            desc: schoolInfo.contact.mobile },
];

export default function Home() {
  return (
    <div className="home-page">

      {/* === HERO === */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left animate-left">
            <div className="hero-tag">
              <VerifiedIcon sx={{ fontSize: 14 }} />
              <span>CBSE Affiliated — Est. {schoolInfo.established}</span>
            </div>
            <h1 className="hero-title">
              Welcome to<br />
              <span className="hero-title-highlight">{schoolInfo.name}</span>
            </h1>
            <p className="hero-subtitle">{schoolInfo.tagline}</p>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <LocationOnIcon sx={{ fontSize: 15, color: '#9ca3af' }} />
                <span>{schoolInfo.address.city}, {schoolInfo.address.state}</span>
              </div>
              <div className="hero-meta-sep" />
              <div className="hero-meta-item">
                <BadgeIcon sx={{ fontSize: 15, color: '#9ca3af' }} />
                <span>Code: {schoolInfo.code}</span>
              </div>
              <div className="hero-meta-sep" />
              <div className="hero-meta-item">
                <VerifiedIcon sx={{ fontSize: 15, color: '#9ca3af' }} />
                <span>CBSE: {schoolInfo.cbseCode}</span>
              </div>
            </div>

            <div className="hero-actions">
              <Link to="/admission" className="btn-primary">
                <AssignmentIcon sx={{ fontSize: 17 }} />
                Apply for Admission
              </Link>
              <Link to="/about" className="btn-outline">
                Explore School
                <ArrowForwardIcon sx={{ fontSize: 17 }} />
              </Link>
            </div>
          </div>

          <div className="hero-right animate-right">
            <div className="hero-card-grid">
              {[
                { label: 'Board Pass %', value: '98.5%', Icon: StarIcon, color: '#d97706' },
                { label: 'School Grade', value: 'A+', Icon: EmojiEventsIcon, color: '#1d4ed8' },
                { label: 'State Toppers', value: '5+', Icon: BarChartIcon, color: '#059669' },
                { label: 'Established', value: '1998', Icon: SchoolIcon, color: '#7c3aed' },
              ].map((c, i) => (
                <div key={i} className="hero-info-card card animate-up" style={{ animationDelay: `${i * 0.08}s` }}>
                  <c.Icon sx={{ fontSize: 22, color: c.color, marginBottom: '8px' }} />
                  <p className="hic-value" style={{ color: c.color }}>{c.value}</p>
                  <p className="hic-label">{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === STATS BAR === */}
      <section className="stats-bar">
        <div className="stats-bar-inner">
          {stats.map((s, i) => (
            <div key={i} className="stat-bar-item animate-up" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="stat-icon-box" style={{ background: s.bg }}>
                <s.Icon sx={{ fontSize: 22, color: s.color }} />
              </div>
              <div>
                <p className="sbi-value" style={{ color: s.color }}>{s.value}</p>
                <p className="sbi-label">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === QUICK ACCESS === */}
      <section className="quick-section page-container">
        <div className="section-header animate-up">
          <div className="section-label">
            <AutoAwesomeIcon sx={{ fontSize: 12 }} />
            Quick Access
          </div>
          <h2 className="section-title">Everything at <span style={{ color: 'var(--accent)' }}>a Glance</span></h2>
          <div className="section-divider" />
        </div>
        <div className="grid-3">
          {quickLinks.map((link, i) => (
            <Link key={i} to={link.to} className="ql-card card animate-up" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="ql-icon">
                <link.Icon sx={{ fontSize: 22, color: 'var(--accent)' }} />
              </div>
              <div className="ql-body">
                <p className="ql-title">{link.label}</p>
                <p className="ql-desc">{link.desc}</p>
              </div>
              <ArrowForwardIcon sx={{ fontSize: 18, color: 'var(--text-muted)', marginLeft: 'auto', flexShrink: 0, transition: 'var(--transition)' }} className="ql-arrow" />
            </Link>
          ))}
        </div>
      </section>

      {/* === ABOUT STRIP === */}
      <section className="about-strip dark-section">
        <div className="about-strip-inner page-container">
          <div className="animate-left">
            <div className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <SchoolIcon sx={{ fontSize: 12 }} /> About Us
            </div>
            <h2 className="section-title-white" style={{ marginTop: '0.5rem' }}>
              Shaping the <span style={{ color: '#60a5fa' }}>Next Generation</span>
            </h2>
            <div className="section-divider" style={{ background: '#60a5fa' }} />
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: '1.8', maxWidth: '520px', marginBottom: '1.5rem' }}>
              {schoolInfo.about}
            </p>
            <Link to="/about" className="btn-outline-white">
              Read More <ArrowForwardIcon sx={{ fontSize: 17 }} />
            </Link>
          </div>
          <div className="about-strip-right animate-right">
            {[
              { Icon: LocationOnIcon, label: 'Address', value: schoolInfo.address.city + ', ' + schoolInfo.address.state },
              { Icon: BadgeIcon,      label: 'School Code', value: schoolInfo.code },
              { Icon: VerifiedIcon,   label: 'CBSE Code', value: schoolInfo.cbseCode },
              { Icon: StarIcon,       label: 'Type', value: schoolInfo.type },
            ].map((item, i) => (
              <div key={i} className="asr-row">
                <div className="asr-icon">
                  <item.Icon sx={{ fontSize: 18, color: '#60a5fa' }} />
                </div>
                <div>
                  <p className="asr-label">{item.label}</p>
                  <p className="asr-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PRINCIPAL & PRAYER === */}
      <section className="messages-section page-container">
        <div className="grid-2">

          {/* Principal Message */}
          <div className="card card-lg msg-card animate-left">
            <div className="msg-header">
              <div className="principal-ava">
                <SchoolIcon sx={{ fontSize: 24, color: '#1d4ed8' }} />
              </div>
              <div>
                <p className="msg-name">Dr. Rajesh Kumar Sharma</p>
                <p className="msg-role">Principal, {schoolInfo.name}</p>
              </div>
            </div>
            <div className="msg-body">
              <FormatQuoteIcon sx={{ fontSize: 32, color: '#e5e7eb', marginBottom: '6px', display: 'block' }} />
              <p className="msg-text">{schoolInfo.principalMessage}</p>
            </div>
          </div>

          {/* Prayer + Thought */}
          <div className="prayer-col">
            <div className="card card-lg prayer-card animate-right">
              <p className="prayer-label">
                <AutoAwesomeIcon sx={{ fontSize: 14, color: '#d97706' }} />
                School Prayer
              </p>
              <p className="prayer-text">{schoolInfo.prayer}</p>
            </div>
            <div className="card card-lg prayer-card animate-right d2">
              <p className="prayer-label">
                <AutoAwesomeIcon sx={{ fontSize: 14, color: '#1d4ed8' }} />
                Motivational Thought
              </p>
              <p className="prayer-text">"{schoolInfo.motivationalThought}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* === ADMISSION CTA === */}
      <section className="cta-section">
        <div className="cta-inner page-container">
          <div className="notice-bar animate-up" style={{ justifyContent: 'center', marginBottom: '1.5rem', width: 'fit-content', margin: '0 auto 1.5rem' }}>
            <VerifiedIcon sx={{ fontSize: 16, color: '#d97706' }} />
            Admissions Open for Session 2025-26 — Limited Seats Available!
          </div>
          <h2 className="section-title center animate-up d1" style={{ textAlign: 'center' }}>
            Shape Your Child's <span style={{ color: 'var(--accent)' }}>Bright Future</span>
          </h2>
          <p className="section-sub animate-up d2" style={{ textAlign: 'center', margin: '0.5rem auto 2rem' }}>
            Join {schoolInfo.name} — world-class education, experienced faculty, and a nurturing environment.
          </p>
          <div className="cta-actions animate-up d3">
            <Link to="/admission" className="btn-primary">
              <AssignmentIcon sx={{ fontSize: 18 }} />
              Fill Admission Form
            </Link>
            <Link to="/contact" className="btn-outline">
              <ContactPhoneIcon sx={{ fontSize: 18 }} />
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .home-page { }

        /* HERO */
        .hero {
          background: var(--primary);
          padding: 4rem 2rem 3.5rem;
          color: white;
        }

        .hero-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 3rem; align-items: center;
        }

        .hero-tag {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 5px 14px;
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
          border-radius: var(--radius-xs);
          font-size: 0.75rem; font-weight: 600; color: rgba(255,255,255,0.75);
          letter-spacing: 0.5px; margin-bottom: 1.2rem;
        }

        .hero-title {
          font-family: 'Merriweather', serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900; color: white;
          line-height: 1.15; margin-bottom: 1rem;
        }

        .hero-title-highlight { color: #60a5fa; }

        .hero-subtitle {
          font-size: 1rem; color: rgba(255,255,255,0.6);
          margin-bottom: 1.5rem; line-height: 1.6; max-width: 440px;
        }

        .hero-meta {
          display: flex; align-items: center; gap: 10px;
          flex-wrap: wrap; margin-bottom: 2rem;
        }

        .hero-meta-item {
          display: flex; align-items: center; gap: 5px;
          font-size: 0.78rem; color: rgba(255,255,255,0.5);
        }

        .hero-meta-sep { width: 1px; height: 14px; background: rgba(255,255,255,0.15); }

        .hero-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }

        /* Hero Info Cards */
        .hero-card-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .hero-info-card {
          padding: 1.2rem; text-align: center;
          background: white; border-radius: var(--radius-md);
          transition: var(--transition);
        }
        .hero-info-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }

        .hic-value {
          font-family: 'Inter', sans-serif;
          font-size: 1.4rem; font-weight: 800;
          line-height: 1; margin-bottom: 3px;
        }
        .hic-label {
          font-size: 0.72rem; color: var(--text-muted);
          font-weight: 500;
        }

        /* STATS BAR */
        .stats-bar {
          background: white;
          border-bottom: 1px solid var(--border);
          border-top: 1px solid var(--border);
        }

        .stats-bar-inner {
          max-width: 1280px; margin: 0 auto;
          display: grid; grid-template-columns: repeat(4, 1fr);
          divide-x: 1px solid var(--border);
        }

        .stat-bar-item {
          display: flex; align-items: center; gap: 14px;
          padding: 1.4rem 2rem;
          border-right: 1px solid var(--border);
        }
        .stat-bar-item:last-child { border-right: none; }

        .stat-icon-box {
          width: 44px; height: 44px;
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .sbi-value {
          font-family: 'Inter', sans-serif;
          font-size: 1.4rem; font-weight: 800;
          line-height: 1; margin-bottom: 2px;
        }
        .sbi-label { font-size: 0.75rem; color: var(--text-muted); font-weight: 500; }

        /* QUICK LINKS */
        .quick-section { padding-top: 3rem; padding-bottom: 2.5rem; }

        .ql-card {
          display: flex; align-items: center; gap: 14px;
          padding: 1.2rem 1.4rem;
          text-decoration: none;
          transition: var(--transition);
        }

        .ql-card:hover {
          border-color: var(--accent);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }

        .ql-card:hover .ql-arrow { color: var(--accent) !important; transform: translateX(4px); }

        .ql-icon {
          width: 42px; height: 42px;
          background: var(--accent-subtle);
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .ql-title {
          font-size: 0.875rem; font-weight: 700;
          color: var(--text-primary); margin-bottom: 2px;
        }
        .ql-desc { font-size: 0.75rem; color: var(--text-muted); }

        /* ABOUT STRIP */
        .about-strip { padding: 4rem 0; }
        .about-strip-inner {
          display: grid; grid-template-columns: 1.2fr 1fr;
          gap: 4rem; align-items: center;
        }

        .about-strip-right {
          display: flex; flex-direction: column; gap: 14px;
        }

        .asr-row {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 14px 18px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--radius-sm);
        }

        .asr-icon {
          width: 36px; height: 36px;
          background: rgba(96,165,250,0.15);
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .asr-label {
          font-size: 0.7rem; color: rgba(255,255,255,0.4);
          font-weight: 600; text-transform: uppercase;
          letter-spacing: 0.8px; margin-bottom: 2px;
        }
        .asr-value { font-size: 0.875rem; color: white; font-weight: 600; }

        /* MESSAGES */
        .messages-section { padding-top: 3rem; padding-bottom: 3rem; }

        .msg-card { padding: 2rem; }
        .msg-header {
          display: flex; align-items: center; gap: 14px; margin-bottom: 1.5rem;
          padding-bottom: 1rem; border-bottom: 1px solid var(--border);
        }

        .principal-ava {
          width: 52px; height: 52px; border-radius: 50%;
          background: var(--accent-subtle); border: 2px solid #bfdbfe;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .msg-name { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 2px; }
        .msg-role { font-size: 0.75rem; color: var(--text-muted); }

        .msg-text {
          font-size: 0.9rem; color: var(--text-secondary);
          line-height: 1.85; font-style: italic;
          border-left: 3px solid var(--accent);
          padding-left: 1rem;
        }

        .prayer-col { display: flex; flex-direction: column; gap: 1.25rem; }
        .prayer-card { padding: 1.5rem; }

        .prayer-label {
          display: flex; align-items: center; gap: 6px;
          font-size: 0.78rem; font-weight: 700;
          color: var(--text-secondary); text-transform: uppercase;
          letter-spacing: 1px; margin-bottom: 0.8rem;
        }

        .prayer-text {
          font-size: 0.875rem; color: var(--text-secondary);
          line-height: 1.85; font-style: italic;
        }

        /* CTA */
        .cta-section { background: white; border-top: 1px solid var(--border); padding: 4rem 0; }
        .cta-inner { text-align: center; }
        .cta-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

        /* Responsive */
        @media (max-width: 1024px) {
          .stats-bar-inner { grid-template-columns: repeat(2, 1fr); }
          .stat-bar-item:nth-child(2) { border-right: none; }
        }

        @media (max-width: 768px) {
          .hero-inner { grid-template-columns: 1fr; }
          .hero-right { display: none; }
          .about-strip-inner { grid-template-columns: 1fr; }
          .stats-bar-inner { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 480px) {
          .stats-bar-inner { grid-template-columns: 1fr; }
          .stat-bar-item { border-right: none; border-bottom: 1px solid var(--border); }
        }
      `}</style>
    </div>
  );
}
