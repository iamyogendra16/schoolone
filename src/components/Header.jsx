import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { schoolInfo } from '../data/schoolData';

// MUI Icons
import MenuIcon from '@mui/icons-material/Menu';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const pageTitles = {
  '/': 'Home',
  '/about': 'About School',
  '/teachers': 'Our Teachers',
  '/students': 'Students',
  '/student-council': 'Student Council',
  '/timetable': 'Time Table',
  '/results': 'School Results',
  '/admission': 'Admission',
  '/fees': 'Fees Structure',
  '/academic-calendar': 'Academic Calendar',
  '/syllabus': 'Subject Syllabus',
  '/rules': 'Rules & Discipline',
  '/dress-code': 'Dress Code',
  '/gallery': 'Photo Gallery',
  '/contact': 'Contact Us',
};

export default function Header({ onMenuToggle }) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'School Portal';
  const isHome = location.pathname === '/';

  return (
    <header className="top-header">
      <div className="hdr-left">
        <button className="hdr-menu-btn" onClick={onMenuToggle} aria-label="Menu">
          <MenuIcon sx={{ fontSize: 22 }} />
        </button>
        <div className="hdr-page-info">
          <h1 className="hdr-title">{title}</h1>
          <p className="hdr-breadcrumb">
            <span>{schoolInfo.name}</span>
            {!isHome && (
              <>
                <ChevronRightIcon sx={{ fontSize: 14, opacity: 0.5 }} />
                <span>{title}</span>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="hdr-right">
        <a
          href={`https://wa.me/${schoolInfo.contact.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hdr-btn hdr-whatsapp"
          title="WhatsApp"
        >
          <WhatsAppIcon sx={{ fontSize: 16 }} />
          <span>WhatsApp</span>
        </a>
        <Link to="/admission" className="hdr-btn hdr-apply">
          <AssignmentIcon sx={{ fontSize: 16 }} />
          <span>Apply Now</span>
        </Link>
      </div>

      <style>{`
        .top-header {
          position: sticky; top: 0;
          height: var(--header-height);
          background: white;
          border-bottom: 1px solid var(--border);
          z-index: 100;
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
          gap: 1rem;
          box-shadow: var(--shadow-xs);
        }

        .hdr-left { display: flex; align-items: center; gap: 12px; min-width: 0; }

        .hdr-menu-btn {
          display: none;
          width: 36px; height: 36px;
          border-radius: var(--radius-sm);
          background: none; border: 1px solid var(--border);
          color: var(--text-secondary); cursor: pointer;
          align-items: center; justify-content: center;
          transition: var(--transition); flex-shrink: 0;
        }
        .hdr-menu-btn:hover { background: var(--bg-main); color: var(--text-primary); }

        .hdr-title {
          font-family: 'Inter', sans-serif;
          font-size: 1rem; font-weight: 700;
          color: var(--text-primary); margin: 0;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }

        .hdr-breadcrumb {
          font-size: 0.72rem; color: var(--text-muted);
          display: flex; align-items: center; gap: 2px;
          font-family: 'Inter', sans-serif;
        }

        .hdr-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

        .hdr-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: var(--radius-sm);
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem; font-weight: 600;
          text-decoration: none; transition: var(--transition);
          white-space: nowrap;
        }

        .hdr-whatsapp {
          background: #f0fdf4; color: #16a34a;
          border: 1px solid #bbf7d0;
        }
        .hdr-whatsapp:hover { background: #dcfce7; }

        .hdr-apply {
          background: var(--primary); color: white;
          border: 1px solid transparent;
        }
        .hdr-apply:hover { background: var(--primary-light); box-shadow: var(--shadow-sm); }

        @media (max-width: 768px) {
          .hdr-menu-btn { display: flex; }
          .hdr-whatsapp span { display: none; }
          .hdr-whatsapp { padding: 7px 10px; }
          .top-header { padding: 0 1rem; }
        }

        @media (max-width: 420px) {
          .hdr-whatsapp { display: none; }
        }
      `}</style>
    </header>
  );
}
