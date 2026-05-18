import React, { useState } from 'react';
import { galleryPhotos } from '../data/schoolData';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import SportsIcon from '@mui/icons-material/Sports';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';
import CelebrationIcon from '@mui/icons-material/Celebration';
import SchoolIcon from '@mui/icons-material/School';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

const categories = ['All', 'Sports', 'Academic', 'Cultural', 'Events', 'Campus'];

const catIcons = {
  All: <PhotoCameraIcon sx={{ fontSize: 16 }} />,
  Sports: <SportsIcon sx={{ fontSize: 16 }} />,
  Academic: <MenuBookIcon sx={{ fontSize: 16 }} />,
  Cultural: <TheaterComedyIcon sx={{ fontSize: 16 }} />,
  Events: <CelebrationIcon sx={{ fontSize: 16 }} />,
  Campus: <SchoolIcon sx={{ fontSize: 16 }} />,
};

const catBgs = {
  Sports:   'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
  Academic: 'linear-gradient(135deg, #065f46 0%, #059669 100%)',
  Cultural: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
  Events:   'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
  Campus:   'linear-gradient(135deg, #374151 0%, #6b7280 100%)',
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === 'All' ? galleryPhotos : galleryPhotos.filter(p => p.category === activeCategory);

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><PhotoLibraryIcon sx={{ fontSize: 13 }} /> Memories</p>
          <h1 className="page-hero-title">Photo Gallery</h1>
          <p className="page-hero-sub">A visual journey through our school's events, achievements, and campus life</p>
        </div>
      </div>

      <div className="page-container">

        {/* Stats */}
        <div className="card animate-up" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            <FilterListIcon sx={{ fontSize: 17, color: 'var(--text-muted)' }} /> Filter by Category:
          </div>
          {categories.slice(1).map(cat => (
            <div key={cat} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>{galleryPhotos.filter(p => p.category === cat).length}</p>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}>{cat}</p>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        <div className="tab-bar animate-up d1">
          {categories.map(cat => (
            <button key={cat} className={`tab-btn ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
              {catIcons[cat]} {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="photo-masonry animate-up d2">
          {filtered.map((photo, i) => (
            <div
              key={photo.id}
              className={`photo-tile ${i === 0 ? 'photo-wide' : ''}`}
              onClick={() => setLightbox(photo)}
              style={{ background: catBgs[photo.category] || 'linear-gradient(135deg, #374151, #6b7280)' }}
            >
              <div className="photo-tile-content">
                <div className="photo-tile-cat-icon">{catIcons[photo.category]}</div>
              </div>
              <div className="photo-tile-overlay">
                <span className="badge badge-gray" style={{ fontSize: '0.68rem', backdropFilter: 'blur(4px)', background: 'rgba(255,255,255,0.9)' }}>{photo.category}</span>
                <div>
                  <p className="photo-tile-title">{photo.title}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)' }}>
                    <ZoomInIcon sx={{ fontSize: 14 }} /> Click to expand
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
            <div className="lightbox-box" onClick={e => e.stopPropagation()}>
              <button className="lightbox-close-btn" onClick={() => setLightbox(null)}>
                <CloseIcon sx={{ fontSize: 20 }} />
              </button>
              <div className="lightbox-img" style={{ background: catBgs[lightbox.category] || '#374151' }}>
                <div style={{ fontSize: '4rem' }}>{catIcons[lightbox.category]}</div>
              </div>
              <div className="lightbox-meta">
                <h3 className="lightbox-title">{lightbox.title}</h3>
                <span className="badge badge-blue">{lightbox.category}</span>
                <p className="lightbox-desc">A memorable moment from our {lightbox.category.toLowerCase()} activities at Sunrise Public School.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .photo-masonry {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 180px;
          gap: 10px;
          margin-bottom: 2rem;
        }

        .photo-tile {
          border-radius: var(--radius-md);
          overflow: hidden; cursor: pointer;
          position: relative;
          display: flex; align-items: center; justify-content: center;
          transition: var(--transition);
        }

        .photo-wide { grid-column: span 2; grid-row: span 2; }

        .photo-tile:hover { transform: scale(1.02); box-shadow: var(--shadow-lg); z-index: 2; }

        .photo-tile-content {
          display: flex; align-items: center; justify-content: center;
          width: 100%; height: 100%; z-index: 1;
          color: rgba(255,255,255,0.4);
        }

        .photo-tile-content .MuiSvgIcon-root { font-size: 2.5rem !important; }
        .photo-wide .photo-tile-content .MuiSvgIcon-root { font-size: 4rem !important; }

        .photo-tile-cat-icon { font-size: 2rem; }

        .photo-tile-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.8));
          display: flex; flex-direction: column;
          justify-content: space-between; padding: 12px;
          opacity: 0; transition: var(--transition); z-index: 2;
        }

        .photo-tile:hover .photo-tile-overlay { opacity: 1; }

        .photo-tile-title { font-size: 0.88rem; font-weight: 700; color: white; margin-bottom: 2px; }

        /* Lightbox */
        .lightbox-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.7); backdrop-filter: blur(6px);
          z-index: 9999; display: flex; align-items: center; justify-content: center;
          padding: 2rem; animation: fadeInUp 0.25s ease;
        }

        .lightbox-box {
          background: white; border-radius: var(--radius-xl);
          overflow: hidden; max-width: 560px; width: 100%;
          position: relative; box-shadow: var(--shadow-lg);
        }

        .lightbox-close-btn {
          position: absolute; top: 10px; right: 10px;
          width: 34px; height: 34px; border-radius: 50%;
          background: rgba(255,255,255,0.9); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; z-index: 1; color: var(--text-primary);
          transition: var(--transition); box-shadow: var(--shadow-sm);
        }

        .lightbox-close-btn:hover { background: white; box-shadow: var(--shadow-md); }

        .lightbox-img { height: 280px; display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.5); }
        .lightbox-img .MuiSvgIcon-root { font-size: 4rem !important; }

        .lightbox-meta { padding: 1.5rem; }
        .lightbox-title { font-family: 'Merriweather', serif; font-size: 1.1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; }
        .lightbox-desc { font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.8rem; line-height: 1.7; }

        @media (max-width: 992px) { .photo-masonry { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 640px) { .photo-masonry { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 140px; } .photo-wide { grid-column: span 2; grid-row: span 1; } }
      `}</style>
    </div>
  );
}
