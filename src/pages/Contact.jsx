import React, { useState } from 'react';
import { schoolInfo } from '../data/schoolData';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const init = { name: '', mobile: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(init);
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><ContactPhoneIcon sx={{ fontSize: 13 }} /> Get In Touch</p>
          <h1 className="page-hero-title">Contact Us</h1>
          <p className="page-hero-sub">We're here to help — reach out through any channel below</p>
        </div>
      </div>

      <div className="page-container">

        {/* Contact Cards */}
        <div className="grid-4 animate-up" style={{ marginBottom: '1.5rem' }}>
          {[
            { Icon: LocationOnIcon, title: 'Address', lines: [schoolInfo.address.full], color: '#1d4ed8', bg: '#eff6ff' },
            { Icon: PhoneIcon, title: 'Phone', lines: [schoolInfo.contact.mobile], color: '#059669', bg: '#ecfdf5', href: `tel:${schoolInfo.contact.mobile}` },
            { Icon: EmailIcon, title: 'Email', lines: [schoolInfo.contact.email], color: '#dc2626', bg: '#fef2f2', href: `mailto:${schoolInfo.contact.email}` },
            { Icon: AccessTimeIcon, title: 'Office Hours', lines: [schoolInfo.timing.school, 'Office: Mon–Sat'], color: '#d97706', bg: '#fffbeb' },
          ].map((c, i) => (
            <div key={i} className="card contact-info-card animate-up" style={{ animationDelay: `${i * 0.06}s`, borderTop: `3px solid ${c.color}` }}>
              <div style={{ width: '42px', height: '42px', background: c.bg, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <c.Icon sx={{ fontSize: 22, color: c.color }} />
              </div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>{c.title}</p>
              {c.lines.map((l, j) => (
                <p key={j} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2px', lineHeight: '1.5' }}>{l}</p>
              ))}
              {c.href && (
                <a href={c.href} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', fontWeight: 600, color: c.color, textDecoration: 'none', marginTop: '0.6rem' }}>
                  Contact <OpenInNewIcon sx={{ fontSize: 13 }} />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Social Media */}
        <div className="card card-lg animate-up d1" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Follow Us on Social Media</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              { Icon: FacebookIcon, label: 'Facebook', url: schoolInfo.contact.social.facebook, color: '#1877f2', bg: '#eff6ff' },
              { Icon: InstagramIcon, label: 'Instagram', url: schoolInfo.contact.social.instagram, color: '#e1306c', bg: '#fdf2f8' },
              { Icon: YouTubeIcon, label: 'YouTube', url: schoolInfo.contact.social.youtube, color: '#ff0000', bg: '#fef2f2' },
              { Icon: TwitterIcon, label: 'Twitter / X', url: schoolInfo.contact.social.twitter, color: '#1da1f2', bg: '#eff6ff' },
            ].map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 18px', background: s.bg, border: `1px solid ${s.bg}`, borderRadius: 'var(--radius-sm)', textDecoration: 'none', flex: 1, minWidth: '140px', transition: 'var(--transition)' }}>
                <s.Icon sx={{ fontSize: 22, color: s.color }} />
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</span>
                <OpenInNewIcon sx={{ fontSize: 14, color: 'var(--text-muted)', marginLeft: 'auto' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Map + Form */}
        <div className="grid-2 animate-up d2" style={{ marginBottom: '1.5rem', alignItems: 'start' }}>
          {/* Map */}
          <div className="card card-lg" style={{ padding: '1.5rem' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LocationOnIcon sx={{ fontSize: 20, color: 'var(--accent)' }} /> Find Us on Map
            </p>
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1rem', border: '1px solid var(--border)' }}>
              <iframe
                src={schoolInfo.googleMapEmbed}
                width="100%" height="280"
                style={{ border: 0, display: 'block' }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location"
              />
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
              <LocationOnIcon sx={{ fontSize: 16, color: 'var(--accent)', flexShrink: 0, marginTop: '1px' }} />
              {schoolInfo.address.full}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a href={`https://maps.google.com/?q=${encodeURIComponent(schoolInfo.address.full)}`} target="_blank" rel="noopener noreferrer" className="btn-accent" style={{ fontSize: '0.8rem', padding: '8px 16px' }}>
                <OpenInNewIcon sx={{ fontSize: 16 }} /> Open in Maps
              </a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(schoolInfo.address.full)}`} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: '0.8rem', padding: '7px 16px' }}>
                Get Directions
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="card card-lg" style={{ padding: '1.5rem' }}>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SendIcon sx={{ fontSize: 18, color: 'var(--accent)' }} /> Send a Message
            </p>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <CheckCircleIcon sx={{ fontSize: 52, color: '#059669', marginBottom: '1rem' }} />
                <h3 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Message Sent!</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>We'll get back to you within 1-2 working days.</p>
                <button className="btn-primary" onClick={() => { setSent(false); setForm(init); }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input name="name" className="form-input" placeholder="Full name" value={form.name} onChange={handle} required />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Mobile *</label>
                    <input type="tel" name="mobile" className="form-input" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" className="form-input" placeholder="email@example.com" value={form.email} onChange={handle} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <select name="subject" className="form-input" value={form.subject} onChange={handle} required>
                    <option value="">Select subject</option>
                    <option>Admission Inquiry</option>
                    <option>Fees Related</option>
                    <option>Academic Query</option>
                    <option>Transport Inquiry</option>
                    <option>Complaint / Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea name="message" className="form-input" placeholder="Your message..." rows="4" value={form.message} onChange={handle} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <SendIcon sx={{ fontSize: 17 }} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quick Contact Bar */}
        <div className="card animate-up d3" style={{ padding: '1.2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', background: 'var(--primary)' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Need immediate assistance?</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href={`tel:${schoolInfo.contact.mobile}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '8px 16px', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600, transition: 'var(--transition)' }}>
              <PhoneIcon sx={{ fontSize: 16 }} /> {schoolInfo.contact.mobile}
            </a>
            <a href={`https://wa.me/${schoolInfo.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '8px 16px', borderRadius: 'var(--radius-sm)', background: '#25d366', border: '1px solid #1ebe5d', color: 'white', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 600, transition: 'var(--transition)' }}>
              <WhatsAppIcon sx={{ fontSize: 16 }} /> WhatsApp
            </a>
          </div>
        </div>

      </div>

      <style>{`
        .contact-info-card { padding: 1.4rem; transition: var(--transition); }
        .contact-info-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
      `}</style>
    </div>
  );
}
