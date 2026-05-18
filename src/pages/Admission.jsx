import React, { useState } from 'react';
import { admissionNotifications, schoolInfo } from '../data/schoolData';

import AssignmentIcon from '@mui/icons-material/Assignment';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import ChecklistIcon from '@mui/icons-material/FactCheck';
import ArticleIcon from '@mui/icons-material/Article';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';

const init = { studentName:'', dob:'', gender:'', class:'', religion:'', category:'', fatherName:'', fatherOccupation:'', motherName:'', motherOccupation:'', mobile:'', email:'', address:'', aadhar:'', previousSchool:'', percentage:'', transport:'no', hostel:'no' };

const steps = ['Personal Details', 'Parent Details', 'Academic Info'];

export default function Admission() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [form, setForm] = useState(init);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = e => { e.preventDefault(); setSubmitted(true); };

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="page-hero-label"><AssignmentIcon sx={{ fontSize: 13 }} /> Admission 2025-26</p>
          <h1 className="page-hero-title">Join Our School</h1>
          <p className="page-hero-sub">Apply for admission and give your child the best educational foundation</p>
        </div>
      </div>

      <div className="page-container">
        <div className="tab-bar animate-up">
          <button className={`tab-btn ${activeTab==='notifications'?'active':''}`} onClick={()=>setActiveTab('notifications')}>
            <NotificationsActiveIcon sx={{fontSize:16}}/> Notifications
          </button>
          <button className={`tab-btn ${activeTab==='form'?'active':''}`} onClick={()=>setActiveTab('form')}>
            <ArticleIcon sx={{fontSize:16}}/> Admission Form
          </button>
          <button className={`tab-btn ${activeTab==='process'?'active':''}`} onClick={()=>setActiveTab('process')}>
            <ChecklistIcon sx={{fontSize:16}}/> Process & Docs
          </button>
        </div>

        {activeTab === 'notifications' && (
          <div className="animate-up d1">
            {admissionNotifications.map((n, i) => (
              <div key={n.id} className={`card card-lg notif-card ${n.urgent ? 'notif-urgent' : ''}`} style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {n.urgent && <span className="badge badge-red"><NotificationsActiveIcon sx={{fontSize:11}}/> URGENT</span>}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CalendarTodayIcon sx={{fontSize:12}}/> {n.date}
                    </span>
                  </div>
                  <span className="badge badge-blue">Notification</span>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.6rem' }}>{n.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1rem' }}>{n.content}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', paddingTop: '0.8rem', borderTop: '1px solid var(--border)' }}>
                  <span style={{ padding: '5px 14px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 'var(--radius-xs)', fontSize: '0.8rem', color: '#92400e', fontWeight: 600 }}>
                    ⏰ Last Date: {n.lastDate}
                  </span>
                  <button className="btn-accent" onClick={() => setActiveTab('form')} style={{ padding: '8px 18px', fontSize: '0.82rem' }}>
                    Apply Now <ArrowForwardIcon sx={{fontSize:16}}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'form' && (
          <div className="animate-up d1">
            {submitted ? (
              <div className="card card-lg" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
                <CheckCircleIcon sx={{ fontSize: 56, color: '#059669', marginBottom: '1rem' }} />
                <h2 style={{ fontFamily: 'Merriweather, serif', fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Application Submitted!</h2>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                  Thank you for applying to <strong>{schoolInfo.name}</strong>. We'll contact you within 2-3 working days.
                </p>
                <div style={{ background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', padding: '1rem', marginBottom: '1.5rem', textAlign: 'left' }}>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}><strong>Name:</strong> {form.studentName}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}><strong>Class:</strong> {form.class}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}><strong>Mobile:</strong> {form.mobile}</p>
                </div>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm(init); setStep(1); }}>Submit Another</button>
              </div>
            ) : (
              <>
                {/* Step Indicator */}
                <div className="step-indicator animate-up" style={{ marginBottom: '1.5rem' }}>
                  {steps.map((s, i) => (
                    <React.Fragment key={i}>
                      <div className={`step-node ${step === i+1 ? 'active' : ''} ${step > i+1 ? 'done' : ''}`}>
                        <div className="step-circle">{step > i+1 ? <CheckCircleIcon sx={{fontSize:16}}/> : i+1}</div>
                        <span className="step-name">{s}</span>
                      </div>
                      {i < steps.length - 1 && <div className={`step-line ${step > i+1 ? 'done' : ''}`} />}
                    </React.Fragment>
                  ))}
                </div>

                <form onSubmit={onSubmit} className="card card-lg" style={{ padding: '2rem' }}>
                  {step === 1 && (
                    <div className="animate-up">
                      <p className="form-section-heading">Personal Details</p>
                      <div className="grid-2">
                        <div className="form-group"><label className="form-label">Student Full Name *</label><input name="studentName" className="form-input" placeholder="Full name" value={form.studentName} onChange={handle} required /></div>
                        <div className="form-group"><label className="form-label">Date of Birth *</label><input type="date" name="dob" className="form-input" value={form.dob} onChange={handle} required /></div>
                        <div className="form-group"><label className="form-label">Gender *</label><select name="gender" className="form-input" value={form.gender} onChange={handle} required><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></div>
                        <div className="form-group"><label className="form-label">Class Applying For *</label><select name="class" className="form-input" value={form.class} onChange={handle} required><option value="">Select</option>{['Nursery','LKG','UKG','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].map(c=><option key={c}>Class {c}</option>)}</select></div>
                        <div className="form-group"><label className="form-label">Religion</label><select name="religion" className="form-input" value={form.religion} onChange={handle}><option value="">Select</option><option>Hindu</option><option>Muslim</option><option>Christian</option><option>Sikh</option><option>Other</option></select></div>
                        <div className="form-group"><label className="form-label">Category</label><select name="category" className="form-input" value={form.category} onChange={handle}><option value="">Select</option><option>General</option><option>OBC</option><option>SC</option><option>ST</option><option>EWS</option></select></div>
                        <div className="form-group"><label className="form-label">Aadhar Number</label><input name="aadhar" className="form-input" placeholder="XXXX XXXX XXXX" value={form.aadhar} onChange={handle} maxLength="14"/></div>
                      </div>
                      <div className="form-actions"><button type="button" className="btn-accent" onClick={()=>setStep(2)}>Next <NavigateNextIcon sx={{fontSize:18}}/></button></div>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="animate-up">
                      <p className="form-section-heading">Parent / Guardian Details</p>
                      <div className="grid-2">
                        <div className="form-group"><label className="form-label">Father's Name *</label><input name="fatherName" className="form-input" placeholder="Father's name" value={form.fatherName} onChange={handle} required /></div>
                        <div className="form-group"><label className="form-label">Father's Occupation</label><input name="fatherOccupation" className="form-input" placeholder="Occupation" value={form.fatherOccupation} onChange={handle} /></div>
                        <div className="form-group"><label className="form-label">Mother's Name *</label><input name="motherName" className="form-input" placeholder="Mother's name" value={form.motherName} onChange={handle} required /></div>
                        <div className="form-group"><label className="form-label">Mother's Occupation</label><input name="motherOccupation" className="form-input" placeholder="Occupation" value={form.motherOccupation} onChange={handle} /></div>
                        <div className="form-group"><label className="form-label">Contact Mobile *</label><input type="tel" name="mobile" className="form-input" placeholder="+91 XXXXX XXXXX" value={form.mobile} onChange={handle} required /></div>
                        <div className="form-group"><label className="form-label">Email Address</label><input type="email" name="email" className="form-input" placeholder="email@example.com" value={form.email} onChange={handle} /></div>
                      </div>
                      <div className="form-group"><label className="form-label">Residential Address *</label><textarea name="address" className="form-input" rows="3" placeholder="Full residential address" value={form.address} onChange={handle} required style={{resize:'vertical'}} /></div>
                      <div className="form-actions"><button type="button" className="btn-outline" onClick={()=>setStep(1)}><NavigateBeforeIcon sx={{fontSize:18}}/> Back</button><button type="button" className="btn-accent" onClick={()=>setStep(3)}>Next <NavigateNextIcon sx={{fontSize:18}}/></button></div>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="animate-up">
                      <p className="form-section-heading">Academic Information</p>
                      <div className="grid-2">
                        <div className="form-group"><label className="form-label">Previous School</label><input name="previousSchool" className="form-input" placeholder="Previous school name" value={form.previousSchool} onChange={handle} /></div>
                        <div className="form-group"><label className="form-label">Last Class Percentage</label><input name="percentage" className="form-input" placeholder="e.g., 85%" value={form.percentage} onChange={handle} /></div>
                        <div className="form-group"><label className="form-label">Transport Required?</label><select name="transport" className="form-input" value={form.transport} onChange={handle}><option value="no">No</option><option value="yes">Yes</option></select></div>
                        <div className="form-group"><label className="form-label">Hostel Required?</label><select name="hostel" className="form-input" value={form.hostel} onChange={handle}><option value="no">No</option><option value="yes">Yes (if available)</option></select></div>
                      </div>
                      <div style={{ padding: '1rem 1.2rem', background: '#f9fafb', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }}>
                        <p style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Declaration</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.8rem', lineHeight: '1.6' }}>I declare that all information provided is true and correct. I agree to abide by the rules and regulations of {schoolInfo.name}.</p>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                          <input type="checkbox" required /> I agree to the terms and conditions *
                        </label>
                      </div>
                      <div className="form-actions"><button type="button" className="btn-outline" onClick={()=>setStep(2)}><NavigateBeforeIcon sx={{fontSize:18}}/> Back</button><button type="submit" className="btn-primary"><CheckCircleIcon sx={{fontSize:18}}/> Submit Application</button></div>
                    </div>
                  )}
                </form>
              </>
            )}
          </div>
        )}

        {activeTab === 'process' && (
          <div className="animate-up d1">
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
              <div className="card card-lg" style={{ padding: '1.8rem' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ChecklistIcon sx={{ fontSize: 20, color: 'var(--accent)' }} /> Admission Process
                </p>
                <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Fill online/offline admission form','Submit required documents','Pay application fee (₹200)','Attend admission test/interview','Result within 3 working days','Pay first fee installment','Collect admission confirmation'].map((s, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '22px', height: '22px', background: 'var(--accent)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.68rem', fontWeight: 700, flexShrink: 0 }}>{i+1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="card card-lg" style={{ padding: '1.8rem' }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ArticleIcon sx={{ fontSize: 20, color: 'var(--accent)' }} /> Required Documents
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['Birth Certificate (original + 2 copies)','Previous Marksheet / Report Card','Transfer Certificate (TC)','Aadhar Card (student + parents)','Passport photographs (4 copies)','Residential proof','Caste Certificate (if applicable)','Medical Fitness Certificate'].map((d, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <CheckCircleIcon sx={{ fontSize: 16, color: '#059669', flexShrink: 0, marginTop: '2px' }} /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="card card-lg" style={{ padding: '1.8rem' }}>
              <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '1.2rem' }}>📞 Admission Helpdesk</p>
              <div className="grid-3">
                {[
                  { Icon: PhoneIcon, label: 'Phone', value: schoolInfo.contact.mobile, href: `tel:${schoolInfo.contact.mobile}`, color: '#1d4ed8' },
                  { Icon: WhatsAppIcon, label: 'WhatsApp', value: schoolInfo.contact.whatsapp, href: `https://wa.me/${schoolInfo.contact.whatsapp.replace(/\D/g,'')}`, color: '#059669' },
                  { Icon: EmailIcon, label: 'Email', value: schoolInfo.contact.email, href: `mailto:${schoolInfo.contact.email}`, color: '#dc2626' },
                ].map((c, i) => (
                  <a key={i} href={c.href} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '1rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', textDecoration: 'none', border: '1px solid var(--border)', transition: 'var(--transition)' }}>
                    <div style={{ width: '40px', height: '40px', background: c.color + '15', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <c.Icon sx={{ fontSize: 20, color: c.color }} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{c.label}</p>
                      <p style={{ fontSize: '0.82rem', fontWeight: 600, color: c.color }}>{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .notif-card { padding: 1.5rem; transition: var(--transition); }
        .notif-card:hover { box-shadow: var(--shadow-md); }
        .notif-urgent { border-left: 4px solid #dc2626; }

        .step-indicator { display: flex; align-items: center; }
        .step-node { display: flex; align-items: center; gap: 8px; }
        .step-circle { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--border); background: white; color: var(--text-muted); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700; flex-shrink: 0; transition: var(--transition); }
        .step-node.active .step-circle { border-color: var(--accent); background: var(--accent); color: white; }
        .step-node.done .step-circle { border-color: #059669; background: #059669; color: white; }
        .step-name { font-size: 0.8rem; font-weight: 600; color: var(--text-muted); white-space: nowrap; }
        .step-node.active .step-name { color: var(--accent); }
        .step-node.done .step-name { color: #059669; }
        .step-line { flex: 1; height: 1px; background: var(--border); margin: 0 8px; }
        .step-line.done { background: #059669; }

        .form-section-heading { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 1.2rem; padding-bottom: 0.8rem; border-bottom: 1px solid var(--border); }
        .form-actions { display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border); }
      `}</style>
    </div>
  );
}
