import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { schoolInfo } from '../data/schoolData';

// MUI Icons
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import BarChartIcon from '@mui/icons-material/BarChart';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import EventNoteIcon from '@mui/icons-material/EventNote';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import GavelIcon from '@mui/icons-material/Gavel';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';

const navItems = [
  { path: '/',                  icon: HomeIcon,                   label: 'Home' },
  { path: '/about',             icon: InfoIcon,                   label: 'About School' },
  { path: '/teachers',          icon: PeopleAltIcon,              label: 'Our Teachers' },
  { path: '/students',          icon: SchoolIcon,                 label: 'Students' },
  { path: '/student-council',   icon: EmojiEventsIcon,            label: 'Student Council' },
  { path: '/timetable',         icon: CalendarMonthIcon,          label: 'Time Table' },
  { path: '/results',           icon: BarChartIcon,               label: 'Results' },
  { path: '/admission',         icon: AssignmentIcon,             label: 'Admission' },
  { path: '/fees',              icon: AccountBalanceWalletIcon,   label: 'Fees Structure' },
  { path: '/academic-calendar', icon: EventNoteIcon,              label: 'Academic Calendar' },
  { path: '/syllabus',          icon: MenuBookIcon,               label: 'Syllabus' },
  { path: '/rules',             icon: GavelIcon,                  label: 'Rules & Discipline' },
  { path: '/dress-code',        icon: CheckroomIcon,              label: 'Dress Code' },
  { path: '/gallery',           icon: PhotoLibraryIcon,           label: 'Gallery' },
  { path: '/contact',           icon: ContactPhoneIcon,           label: 'Contact Us' },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {isOpen && (
        <div className="sb-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sb-brand">
          <div className="sb-logo">
            <SchoolIcon sx={{ fontSize: 22, color: '#ffffff' }} />
          </div>
          <div className="sb-brand-text">
            <p className="sb-school-name">{schoolInfo.name}</p>
            <p className="sb-code">CBSE: {schoolInfo.cbseCode}</p>
          </div>
          <button className="sb-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="sb-divider" />

        {/* Nav */}
        <nav className="sb-nav">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sb-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon sx={{ fontSize: 18, flexShrink: 0 }} />
                <span className="sb-label">{item.label}</span>
                {isActive && <span className="sb-active-pip" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="sb-footer">
          <ContactPhoneIcon sx={{ fontSize: 14, opacity: 0.5 }} />
          <span>{schoolInfo.contact.mobile}</span>
        </div>
      </aside>

      <style>{`
        .sidebar {
          position: fixed; left: 0; top: 0; bottom: 0;
          width: var(--sidebar-width);
          background: #111827;
          border-right: 1px solid rgba(255,255,255,0.07);
          z-index: 999;
          display: flex; flex-direction: column;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
        }

        .sb-overlay {
          display: none;
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.45);
          z-index: 998;
          backdrop-filter: blur(2px);
        }

        .sb-brand {
          display: flex; align-items: center; gap: 10px;
          padding: 18px 16px 14px;
          position: relative;
        }

        .sb-logo {
          width: 38px; height: 38px;
          border-radius: 8px;
          background: #1d4ed8;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .sb-brand-text { flex: 1; min-width: 0; }

        .sb-school-name {
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem; font-weight: 700;
          color: white; line-height: 1.3;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }

        .sb-code {
          font-family: 'Inter', sans-serif;
          font-size: 0.68rem; color: rgba(255,255,255,0.4);
        }

        .sb-close {
          position: absolute; top: 12px; right: 10px;
          background: none; border: none;
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem; cursor: pointer;
          padding: 4px 7px; border-radius: 4px;
          display: none; transition: var(--transition);
        }
        .sb-close:hover { color: white; background: rgba(255,255,255,0.08); }

        .sb-divider {
          height: 1px;
          background: rgba(255,255,255,0.07);
          margin: 0 12px;
        }

        .sb-nav {
          flex: 1; overflow-y: auto;
          padding: 10px 8px;
          display: flex; flex-direction: column; gap: 1px;
        }
        .sb-nav::-webkit-scrollbar { width: 3px; }
        .sb-nav::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }

        .sb-item {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 10px;
          border-radius: 7px;
          text-decoration: none;
          color: rgba(255,255,255,0.6);
          font-family: 'Inter', sans-serif;
          font-size: 0.82rem; font-weight: 500;
          transition: var(--transition);
          position: relative;
        }

        .sb-item:hover {
          background: rgba(255,255,255,0.06);
          color: white;
        }

        .sb-item.active {
          background: rgba(29,78,216,0.18);
          color: white;
          font-weight: 600;
        }

        .sb-item.active .MuiSvgIcon-root {
          color: #60a5fa !important;
        }

        .sb-label { flex: 1; }

        .sb-active-pip {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #60a5fa;
          flex-shrink: 0;
        }

        .sb-footer {
          display: flex; align-items: center; gap: 7px;
          padding: 12px 16px;
          border-top: 1px solid rgba(255,255,255,0.06);
          font-family: 'Inter', sans-serif;
          font-size: 0.73rem;
          color: rgba(255,255,255,0.35);
        }

        @media (max-width: 768px) {
          .sidebar { transform: translateX(-100%); }
          .sidebar.open { transform: translateX(0); }
          .sb-close { display: block; }
          .sb-overlay { display: block; }
        }
      `}</style>
    </>
  );
}
