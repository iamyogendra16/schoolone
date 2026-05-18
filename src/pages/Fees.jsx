import React from 'react';
import { feesStructure } from '../data/schoolData';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PaymentIcon from '@mui/icons-material/Payment';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

export default function Fees() {
  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><AccountBalanceWalletIcon sx={{ fontSize: 13 }} /> Fees</p>
          <h1 className="page-hero-title">Fee Structure 2025-26</h1>
          <p className="page-hero-sub">Transparent and clear fee details for all classes</p>
        </div>
      </div>

      <div className="page-container">
        {/* Notice */}
        <div className="card animate-up" style={{ padding: '1rem 1.4rem', marginBottom: '1.5rem', display: 'flex', gap: '10px', alignItems: 'flex-start', borderLeft: '4px solid var(--accent)', background: '#eff6ff' }}>
          <InfoOutlinedIcon sx={{ fontSize: 20, color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '0.85rem', color: '#1e40af', lineHeight: '1.6' }}>
            All fees are for academic session 2025-26. Concession available for meritorious and economically weaker students. Transport fees are optional.
          </p>
        </div>

        {/* Fee Table */}
        <div className="card card-lg animate-up d1" style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Class-wise Fee Details</p>
            <span className="badge badge-blue">2025-26</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="school-table">
              <thead>
                <tr>
                  <th>Class Group</th>
                  <th>Admission Fee</th>
                  <th>Tuition / Month</th>
                  <th>Annual Charges</th>
                  <th>Transport / Month</th>
                  <th>Development Fee</th>
                  <th>Annual Total *</th>
                </tr>
              </thead>
              <tbody>
                {feesStructure.map((fee, i) => {
                  const total = fee.tuitionMonthly * 12 + fee.annualCharges + fee.developmentFee;
                  return (
                    <tr key={i}>
                      <td><span className="badge badge-gray">{fee.class}</span></td>
                      <td>₹{fee.admissionFee.toLocaleString()}</td>
                      <td><strong style={{ color: 'var(--accent)' }}>₹{fee.tuitionMonthly.toLocaleString()}</strong></td>
                      <td>₹{fee.annualCharges.toLocaleString()}</td>
                      <td style={{ color: 'var(--text-muted)' }}>₹{fee.transportMonthly.toLocaleString()}</td>
                      <td>₹{fee.developmentFee.toLocaleString()}</td>
                      <td><strong style={{ color: 'var(--text-primary)' }}>₹{total.toLocaleString()}</strong></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ padding: '0.8rem 1.5rem', fontSize: '0.72rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', fontStyle: 'italic' }}>
            * Annual Total = (Tuition × 12) + Annual Charges + Development Fee (Excluding Transport & Admission Fee)
          </p>
        </div>

        <div className="grid-2 animate-up d2" style={{ marginBottom: '1.5rem' }}>
          {/* Payment Modes */}
          <div className="card card-lg" style={{ padding: '1.5rem' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PaymentIcon sx={{ fontSize: 20, color: 'var(--accent)' }} /> Payment Modes
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['🏦 Bank Transfer / NEFT / RTGS','📱 UPI (PhonePe, GPay, Paytm)','🏧 Debit / Credit Card','💵 Cash (at school office only)','📝 Demand Draft / Cheque'].map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: 'var(--bg-main)', borderRadius: 'var(--radius-xs)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {m}
                </div>
              ))}
            </div>
          </div>

          {/* Payment Schedule */}
          <div className="card card-lg" style={{ padding: '1.5rem' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarTodayIcon sx={{ fontSize: 20, color: 'var(--accent)' }} /> Payment Schedule
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem' }}>
              {[
                { q: 'Q1 (Apr – Jun)', due: 'April 10', note: '+ Admission / Annual Charges' },
                { q: 'Q2 (Jul – Sep)', due: 'July 10', note: '' },
                { q: 'Q3 (Oct – Dec)', due: 'October 10', note: '' },
                { q: 'Q4 (Jan – Mar)', due: 'January 10', note: '' },
              ].map((q, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', background: 'var(--bg-main)', borderRadius: 'var(--radius-xs)', gap: '1rem' }}>
                  <div>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{q.q}</p>
                    {q.note && <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{q.note}</p>}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, whiteSpace: 'nowrap' }}>Due: {q.due}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: '8px 12px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-xs)', fontSize: '0.8rem', color: '#dc2626', fontWeight: 600 }}>
              ⚠️ Late fee: ₹50 per day after due date
            </div>
          </div>
        </div>

        {/* Concession */}
        <div className="card card-lg animate-up d3" style={{ padding: '1.8rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CardGiftcardIcon sx={{ fontSize: 20, color: '#d97706' }} /> Fee Concession Policy
          </p>
          <div className="grid-3">
            {[
              { label: 'Sibling Discount', value: '10% off', desc: 'For 2nd child onwards', color: '#1d4ed8', bg: '#eff6ff' },
              { label: 'Merit Scholarship', value: '25% off', desc: 'Students with 90%+ marks', color: '#059669', bg: '#ecfdf5' },
              { label: 'RTE Free Education', value: '100% free', desc: 'As per government norms', color: '#dc2626', bg: '#fef2f2' },
              { label: 'Staff Ward', value: '50% off', desc: 'For school staff children', color: '#7c3aed', bg: '#f5f3ff' },
              { label: 'Sports Achiever', value: '15% off', desc: 'State / National level players', color: '#0891b2', bg: '#ecfeff' },
              { label: 'EWS Category', value: 'Up to 50%', desc: 'Annual income < ₹1 lakh', color: '#d97706', bg: '#fffbeb' },
            ].map((c, i) => (
              <div key={i} style={{ padding: '1rem', background: c.bg, border: `1px solid ${c.bg}`, borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                <p style={{ fontSize: '1.2rem', fontWeight: 800, color: c.color, marginBottom: '3px' }}>{c.value}</p>
                <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>{c.label}</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
