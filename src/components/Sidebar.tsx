import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, User, Calendar as CalendarIcon, ShoppingCart, Settings, 
  MessageSquare, Download, Plus, Trash2, CheckCircle
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, initialTab = 'profile' }) => {
  const { 
    user, setUser, theme, setTheme, events, addEvent, toggleEvent, 
    cart, addToCart, removeFromCart, setIsAuthenticated
  } = useApp();
  
  const [activeSubTab, setActiveSubTab] = useState(initialTab);
  
  // Settings Form States
  const [name, setName] = useState(user.name);
  const [college, setCollege] = useState(user.college);
  const [branch, setBranch] = useState(user.branch);
  const [cgpa, setCgpa] = useState<string | number>(user.cgpa);
  const [attendance, setAttendance] = useState<string | number>(user.attendance);
  
  // New Calendar Event States
  const [eventTitle, setEventTitle] = useState('');
  const [eventType, setEventType] = useState<'exam' | 'assignment' | 'lab' | 'class'>('class');
  const [eventDate, setEventDate] = useState('2026-07-08');
  const [eventTime, setEventTime] = useState('10:00 AM');

  // Marketplace Shop Items
  const shopItems = [
    { id: 'm1', name: 'Texas Instruments TI-36X Pro Calculator', price: 2499, category: 'Electronics' },
    { id: 'm2', name: 'Cotton Lab Coat (Anti-acid)', price: 490, category: 'Apparel' },
    { id: 'm3', name: 'Arduino Nano Starter Hardware Kit', price: 1290, category: 'Components' },
    { id: 'm4', name: 'Introduction to Algorithms (CLRS)', price: 850, category: 'Books' },
    { id: 'm5', name: 'Handwritten Circuit Theory Notes (Sem 3)', price: 150, category: 'Notes' }
  ];

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name,
      college,
      branch,
      cgpa: Number(cgpa),
      attendance: Number(attendance)
    }));
    alert('Profile parameters updated securely!');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle) return;
    addEvent({
      title: eventTitle,
      type: eventType,
      date: eventDate,
      time: eventTime
    });
    setEventTitle('');
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '100%',
      maxWidth: '450px',
      height: '100vh',
      zIndex: 1000,
      background: 'var(--bg-secondary)',
      borderLeft: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      flexDirection: 'column',
      animation: 'slideUp 0.3s ease-out'
    }} className="glass">
      
      {/* Sidebar Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'var(--primary-gradient)',
            width: '8px',
            height: '24px',
            borderRadius: '4px'
          }}></div>
          <h2 style={{ textTransform: 'capitalize', fontSize: '1.25rem' }}>{activeSubTab}</h2>
        </div>
        <button onClick={onClose} style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-secondary)',
          cursor: 'pointer'
        }}>
          <X size={20} />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div style={{
        display: 'flex',
        gap: '0.25rem',
        padding: '0.5rem',
        background: 'var(--bg-primary)',
        overflowX: 'auto',
        borderBottom: '1px solid var(--border-color)'
      }}>
        {[
          { id: 'profile', label: 'Profile', icon: <User size={16} /> },
          { id: 'calendar', label: 'Calendar', icon: <CalendarIcon size={16} /> },
          { id: 'marketplace', label: 'Marketplace', icon: <ShoppingCart size={16} /> },
          { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
          { id: 'help', label: 'Feedback', icon: <MessageSquare size={16} /> }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveSubTab(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.8rem',
              fontSize: '0.8rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: activeSubTab === item.id ? 'var(--primary-gradient)' : 'transparent',
              color: activeSubTab === item.id ? '#ffffff' : 'var(--text-secondary)',
              whiteSpace: 'nowrap'
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* Sidebar Content Container */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
        
        {/* --- PROFILE VIEWER --- */}
        {activeSubTab === 'profile' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--primary-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontSize: '2rem',
                fontWeight: 'bold',
                boxShadow: 'var(--shadow-md)'
              }}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3>{user.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{user.college}</p>
                <div style={{
                  display: 'inline-block',
                  marginTop: '0.5rem',
                  padding: '0.2rem 0.6rem',
                  background: 'var(--primary-glow)',
                  borderRadius: '12px',
                  color: 'var(--primary)',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>
                  {user.branch}
                </div>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.75rem',
              background: 'rgba(0, 0, 0, 0.1)',
              padding: '1rem',
              borderRadius: '8px'
            }}>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>CURRENT CGPA</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--success)' }}>{user.cgpa} / 10</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>ATTENDANCE</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: user.attendance >= 75 ? 'var(--success)' : 'var(--error)' }}>
                  {user.attendance}%
                </p>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>COMPLETED CREDITS</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{user.credits} Credits</p>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>CURRENT SEMESTER</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Semester {user.semester}</p>
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: '0.75rem' }}>Offline Downloads</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  { name: 'Fluid Mechanics Lab Record.pdf', size: '2.4 MB' },
                  { name: 'Computer Networks Lecture 12-15.pdf', size: '8.1 MB' },
                  { name: 'GATE CSE Mock Exam syllabus.docx', size: '1.2 MB' }
                ].map((dl, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.6rem 0.8rem',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '6px',
                    fontSize: '0.85rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Download size={14} style={{ color: 'var(--primary)' }} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>
                        {dl.name}
                      </span>
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{dl.size}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => {
                setIsAuthenticated(false);
                onClose();
              }}
              className="btn-secondary" 
              style={{ 
                width: '100%', 
                justifyContent: 'center', 
                background: 'rgba(239, 68, 68, 0.1)', 
                color: 'var(--error)', 
                borderColor: 'rgba(239, 68, 68, 0.25)',
                marginTop: '1.5rem'
              }}
            >
              Sign Out Session
            </button>
          </div>
        )}

        {/* --- CALENDAR --- */}
        {activeSubTab === 'calendar' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <form onSubmit={handleAddEvent} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              background: 'rgba(255, 255, 255, 0.02)',
              padding: '1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              <h4>Schedule New Event</h4>
              <input
                type="text"
                placeholder="Event Title..."
                className="input-field"
                value={eventTitle}
                onChange={e => setEventTitle(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select
                  value={eventType}
                  onChange={e => setEventType(e.target.value as any)}
                  className="input-field"
                  style={{ flex: 1 }}
                >
                  <option value="class">Lecture</option>
                  <option value="exam">Exam</option>
                  <option value="lab">Lab session</option>
                  <option value="assignment">Assignment</option>
                </select>
                <input
                  type="date"
                  className="input-field"
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
              <input
                type="text"
                placeholder="e.g. 10:00 AM"
                className="input-field"
                value={eventTime}
                onChange={e => setEventTime(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                <Plus size={16} /> Add to Schedule
              </button>
            </form>

            <div>
              <h4 style={{ marginBottom: '0.75rem' }}>Upcoming Schedule</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {events.map(event => (
                  <div
                    key={event.id}
                    onClick={() => toggleEvent(event.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      background: event.completed ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${event.completed ? 'var(--success)' : 'var(--border-color)'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      opacity: event.completed ? 0.7 : 1,
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <CheckCircle 
                        size={18} 
                        style={{ color: event.completed ? 'var(--success)' : 'var(--text-muted)' }} 
                      />
                      <div>
                        <p style={{
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          textDecoration: event.completed ? 'line-through' : 'none'
                        }}>
                          {event.title}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {event.date} • {event.time}
                        </p>
                      </div>
                    </div>
                    <span style={{
                      fontSize: '0.7rem',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                      fontWeight: 'bold',
                      background: 
                        event.type === 'exam' ? 'rgba(239, 68, 68, 0.15)' :
                        event.type === 'assignment' ? 'rgba(245, 158, 11, 0.15)' :
                        event.type === 'lab' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                      color:
                        event.type === 'exam' ? 'var(--error)' :
                        event.type === 'assignment' ? 'var(--warning)' :
                        event.type === 'lab' ? 'var(--info)' : 'var(--primary)'
                    }}>
                      {event.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- MARKETPLACE --- */}
        {activeSubTab === 'marketplace' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'var(--primary-glow)',
              padding: '0.8rem 1rem',
              borderRadius: '8px'
            }}>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Cart Total</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₹{calculateTotal()}</p>
              </div>
              <button 
                onClick={() => {
                  if (cart.length === 0) return alert('Your cart is empty');
                  alert('Order simulated successfully! Standard shipping initiated.');
                }}
                className="btn-primary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              >
                Checkout ({cart.reduce((a, b) => a + b.quantity, 0)})
              </button>
            </div>

            {cart.length > 0 && (
              <div>
                <h5 style={{ marginBottom: '0.5rem' }}>Cart Contents</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem',
                      background: 'rgba(255,255,255,0.01)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      fontSize: '0.8rem'
                    }}>
                      <span>{item.name} (x{item.quantity})</span>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 style={{ marginBottom: '0.75rem' }}>Available Student Electronics & Gear</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {shopItems.map(item => (
                  <div key={item.id} style={{
                    padding: '0.8rem',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h5 style={{ fontWeight: '500' }}>{item.name}</h5>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.category}</span>
                      </div>
                      <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{item.price}</span>
                    </div>
                    <button 
                      onClick={() => {
                        addToCart({ id: item.id, name: item.name, price: item.price, category: item.category });
                      }}
                      className="btn-secondary" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', justifyContent: 'center' }}
                    >
                      <ShoppingCart size={14} /> Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- SETTINGS --- */}
        {activeSubTab === 'settings' && (
          <div className="animate-fade-in">
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4>Modify Student Profile Params</h4>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Full Name</label>
                <input
                  type="text"
                  className="input-field"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>College</label>
                <input
                  type="text"
                  className="input-field"
                  value={college}
                  onChange={e => setCollege(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Branch / Department</label>
                <input
                  type="text"
                  className="input-field"
                  value={branch}
                  onChange={e => setBranch(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Current CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    className="input-field"
                    value={cgpa}
                    onChange={e => setCgpa(e.target.value)}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Attendance (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="input-field"
                    value={attendance}
                    onChange={e => setAttendance(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Theme Mode</label>
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.25rem' }}>
                  {[
                    { id: 'dark', label: 'Dark' },
                    { id: 'amoled', label: 'AMOLED' },
                    { id: 'light', label: 'Light' }
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id as any)}
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        fontSize: '0.8rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer',
                        background: theme === t.id ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.02)',
                        color: theme === t.id ? '#ffffff' : 'var(--text-secondary)'
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                Save Profile Parameters
              </button>
            </form>

            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              background: 'rgba(239, 68, 68, 0.05)',
              border: '1px solid var(--error)',
              borderRadius: '8px'
            }}>
              <h5 style={{ color: 'var(--error)', marginBottom: '0.5rem' }}>Cloud Synchronization</h5>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                All notes, projects and progress metrics are backed up to Cloudflare R2 / PostgreSQL databases automatically in background.
              </p>
              <button 
                onClick={() => alert('Offline database sync complete!')}
                className="btn-secondary" 
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem' }}
              >
                Force Cloud Sync Now
              </button>
            </div>
          </div>
        )}

        {/* --- HELP / FEEDBACK --- */}
        {activeSubTab === 'help' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4>Send Feedback & Bug Reports</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Spot a compilation error or want college-specific timetables loaded? Drop the development crew a direct note.
            </p>
            <textarea 
              rows={4}
              placeholder="Tell us what you'd like to see added..."
              className="input-field"
              style={{ resize: 'none' }}
            />
            <button 
              onClick={() => {
                alert('Feedback submitted securely. Thank you for contributing to Engineering OS!');
              }}
              className="btn-primary" 
              style={{ justifyContent: 'center' }}
            >
              Submit Feedback
            </button>

            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              background: 'var(--bg-primary)',
              borderRadius: '8px',
              fontSize: '0.8rem'
            }}>
              <h5 style={{ marginBottom: '0.5rem' }}>Frequently Asked Questions</h5>
              <p style={{ fontWeight: '500' }}>Can I work offline?</p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                Yes! Cloud Notes, formula cheat-sheets, and offline downloads are fully cached on your device.
              </p>
              <p style={{ fontWeight: '500' }}>How do I unlock new study badges?</p>
              <p style={{ color: 'var(--text-muted)' }}>
                Complete quizzes, grade resumes, simulate lab modules, and code challenges inside the super app.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
