import React from 'react';
import { studentStats } from '../data/schoolData';

import SchoolIcon from '@mui/icons-material/School';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ManIcon from '@mui/icons-material/Man';
import WomanIcon from '@mui/icons-material/Woman';
import GridViewIcon from '@mui/icons-material/GridView';

const total = studentStats.reduce((a, b) => a + b.total, 0);
const totalBoys = studentStats.reduce((a, b) => a + b.boys, 0);
const totalGirls = studentStats.reduce((a, b) => a + b.girls, 0);

export default function Students() {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><SchoolIcon sx={{ fontSize: 13 }} /> Students</p>
          <h1 className="page-hero-title">Student Strength</h1>
          <p className="page-hero-sub">Class-wise distribution — Academic Session 2024-25</p>
        </div>
      </div>

      <div className="page-container">

        {/* Summary */}
        <div className="grid-4 animate-up" style={{ marginBottom: '1.5rem' }}>
          {[
            { label: 'Total Students', value: total,      Icon: PeopleAltIcon, color: '#1d4ed8', bg: '#eff6ff' },
            { label: 'Total Boys',     value: totalBoys,  Icon: ManIcon,       color: '#0891b2', bg: '#ecfeff' },
            { label: 'Total Girls',    value: totalGirls, Icon: WomanIcon,     color: '#db2777', bg: '#fdf2f8' },
            { label: 'Total Classes',  value: studentStats.length, Icon: GridViewIcon, color: '#059669', bg: '#ecfdf5' },
          ].map((s, i) => (
            <div key={i} className="card stat-card animate-up" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="stat-icon-wrap" style={{ background: s.bg }}>
                <s.Icon sx={{ fontSize: 22, color: s.color }} />
              </div>
              <p className="stat-value" style={{ color: s.color }}>{s.value}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="card card-lg animate-up d2" style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Class-wise Student Distribution</p>
            <span className="badge badge-blue">2024-25</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="school-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Boys</th>
                  <th>Girls</th>
                  <th>Total</th>
                  <th>Sections</th>
                  <th style={{ minWidth: '140px' }}>Distribution</th>
                </tr>
              </thead>
              <tbody>
                {studentStats.map((row, i) => {
                  const max = Math.max(...studentStats.map(s => s.total));
                  const pct = Math.round((row.total / max) * 100);
                  return (
                    <tr key={i}>
                      <td><span className="badge badge-gray">{row.class}</span></td>
                      <td><span style={{ color: '#0891b2', fontWeight: 600 }}>{row.boys}</span></td>
                      <td><span style={{ color: '#db2777', fontWeight: 600 }}>{row.girls}</span></td>
                      <td><span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{row.total}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '3px' }}>
                          {Array(row.sections).fill('').map((_, j) => (
                            <div key={j} style={{ width: '16px', height: '16px', background: 'var(--accent)', borderRadius: '3px', fontSize: '0.6rem', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                              {String.fromCharCode(65 + j)}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="progress-wrap" style={{ flex: 1 }}>
                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', width: '28px', textAlign: 'right' }}>{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td><strong>Grand Total</strong></td>
                  <td><strong style={{ color: '#0891b2' }}>{totalBoys}</strong></td>
                  <td><strong style={{ color: '#db2777' }}>{totalGirls}</strong></td>
                  <td><strong style={{ color: 'var(--accent)', fontSize: '1rem' }}>{total}</strong></td>
                  <td>—</td>
                  <td>—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="card card-lg animate-up d3" style={{ padding: '1.5rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
            Visual Strength Overview
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '180px', paddingBottom: '1.5rem', overflowX: 'auto' }}>
            {studentStats.map((s, i) => {
              const max = Math.max(...studentStats.map(x => x.total));
              const h = (s.total / max) * 100;
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', flex: '1', minWidth: '38px', height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{s.total}</span>
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ width: '100%', height: `${h}%`, background: 'var(--accent)', borderRadius: '3px 3px 0 0', minHeight: '4px', opacity: 0.8 + (i % 3) * 0.07 }} />
                  </div>
                  <span style={{ fontSize: '0.58rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.2 }}>{s.class.replace('Class ', 'C.')}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
