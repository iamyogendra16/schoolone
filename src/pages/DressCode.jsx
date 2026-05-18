import React, { useState } from 'react';
import { dressCode } from '../data/schoolData';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import ManIcon from '@mui/icons-material/Man';
import WomanIcon from '@mui/icons-material/Woman';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SportsIcon from '@mui/icons-material/Sports';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import CancelOutlinedIcon from '@mui/icons-material/Cancel';

export default function DressCode() {
  const [gender, setGender] = useState('boys');
  const [season, setSeason] = useState('summer');

  const dress = dressCode[gender][season];

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><CheckroomIcon sx={{ fontSize: 13 }} /> Uniform</p>
          <h1 className="page-hero-title">School Dress Code</h1>
          <p className="page-hero-sub">Uniform promotes equality, discipline, and school pride</p>
        </div>
      </div>

      <div className="page-container">

        {/* Color Banner */}
        <div className="card card-lg animate-up" style={{ padding: '1.8rem 2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1 }}>
            <CheckroomIcon sx={{ fontSize: 40, color: '#374151' }} />
            <div>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Navy Blue & White — School Colors</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6', maxWidth: '420px' }}>
                All students must wear the prescribed school uniform. Uniforms are available at the school cooperative store.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexShrink: 0 }}>
            {[
              { color: '#1e3a8a', name: 'Navy Blue' },
              { color: '#ffffff', name: 'White', border: '1px solid #e5e7eb' },
              { color: '#6b7280', name: 'Grey' },
              { color: '#000000', name: 'Black', border: '1px solid #374151' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: s.color, border: s.border, boxShadow: '0 2px 6px rgba(0,0,0,0.15)', margin: '0 auto 5px' }} />
                <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>{s.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Selectors */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '6px', background: 'white', border: '1px solid var(--border)', padding: '4px', borderRadius: 'var(--radius-sm)' }}>
            <button onClick={() => setGender('boys')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 18px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: 'Inter', fontSize: '0.85rem', fontWeight: 600, transition: 'var(--transition)', background: gender === 'boys' ? 'var(--primary)' : 'transparent', color: gender === 'boys' ? 'white' : 'var(--text-muted)' }}>
              <ManIcon sx={{ fontSize: 18 }} /> Boys
            </button>
            <button onClick={() => setGender('girls')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 18px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: 'Inter', fontSize: '0.85rem', fontWeight: 600, transition: 'var(--transition)', background: gender === 'girls' ? 'var(--primary)' : 'transparent', color: gender === 'girls' ? 'white' : 'var(--text-muted)' }}>
              <WomanIcon sx={{ fontSize: 18 }} /> Girls
            </button>
          </div>
          <div style={{ display: 'flex', gap: '6px', background: 'white', border: '1px solid var(--border)', padding: '4px', borderRadius: 'var(--radius-sm)' }}>
            <button onClick={() => setSeason('summer')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 18px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: 'Inter', fontSize: '0.85rem', fontWeight: 600, transition: 'var(--transition)', background: season === 'summer' ? 'var(--primary)' : 'transparent', color: season === 'summer' ? 'white' : 'var(--text-muted)' }}>
              <WbSunnyIcon sx={{ fontSize: 18 }} /> Summer
            </button>
            <button onClick={() => setSeason('winter')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 18px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: 'Inter', fontSize: '0.85rem', fontWeight: 600, transition: 'var(--transition)', background: season === 'winter' ? 'var(--primary)' : 'transparent', color: season === 'winter' ? 'white' : 'var(--text-muted)' }}>
              <AcUnitIcon sx={{ fontSize: 18 }} /> Winter
            </button>
          </div>
        </div>

        {/* Dress Details */}
        <div className="card card-lg animate-up d1" style={{ padding: '1.8rem', marginBottom: '1.25rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {gender === 'boys' ? <ManIcon sx={{ fontSize: 20 }} /> : <WomanIcon sx={{ fontSize: 20 }} />}
            {gender === 'boys' ? 'Boys' : 'Girls'} — {season === 'summer' ? 'Summer' : 'Winter'} Uniform
          </p>
          <div className="grid-3">
            {Object.entries(dress).map(([key, value], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0.9rem 1rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                <div style={{ width: '36px', height: '36px', background: '#eff6ff', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CheckroomIcon sx={{ fontSize: 18, color: 'var(--accent)' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{formatLabel(key)}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sports Dress */}
        <div className="card card-lg animate-up d2" style={{ padding: '1.8rem', marginBottom: '1.25rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SportsIcon sx={{ fontSize: 20, color: '#059669' }} /> Sports / P.E. Dress
          </p>
          <div className="grid-3">
            {Object.entries(dressCode.sportsDress).map(([key, value], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0.9rem 1rem', background: '#f0fdf4', border: '1px solid #a7f3d0', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: '36px', height: '36px', background: '#dcfce7', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <SportsIcon sx={{ fontSize: 18, color: '#059669' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.7rem', fontWeight: 600, color: '#065f46', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{formatLabel(key)}</p>
                  <p style={{ fontSize: '0.85rem', color: '#166534', fontWeight: 500 }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rules */}
        <div className="card animate-up d3" style={{ padding: '1.5rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Uniform Rules & Regulations</p>
          <div className="grid-2">
            {[
              { ok: true,  rule: 'Uniform must be clean, ironed, and properly worn every day' },
              { ok: true,  rule: 'School shoes must be polished and clean' },
              { ok: true,  rule: 'Hair must be neatly combed; girls must tie hair' },
              { ok: true,  rule: 'Name tag/ID card must be worn at all times' },
              { ok: false, rule: 'No jewelry, nail polish, or makeup allowed' },
              { ok: false, rule: 'No modification to the uniform design' },
              { ok: false, rule: 'No colored shoes or socks (except as prescribed)' },
              { ok: false, rule: 'No oversized or undersized uniform' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '8px 10px', background: r.ok ? '#f0fdf4' : '#fef2f2', borderRadius: 'var(--radius-xs)', border: `1px solid ${r.ok ? '#a7f3d0' : '#fecaca'}`, fontSize: '0.85rem', color: r.ok ? '#166534' : '#991b1b' }}>
                {r.ok
                  ? <CheckCircleOutlineIcon sx={{ fontSize: 17, color: '#059669', flexShrink: 0, marginTop: '1px' }} />
                  : <CancelOutlinedIcon sx={{ fontSize: 17, color: '#dc2626', flexShrink: 0, marginTop: '1px' }} />
                }
                {r.rule}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatLabel(key) {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
}
