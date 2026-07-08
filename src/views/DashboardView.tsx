import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, AlertCircle, Sparkles, Check
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { user, streak, incrementStreak, addXP } = useApp();

  // Attendance Predictor states
  const [attended, setAttended] = useState(29);
  const [conducted, setConducted] = useState(40);
  const [target, setTarget] = useState(75);
  const [selectedCourse, setSelectedCourse] = useState('CS 302: Operating Systems');

  // Daily goals checklist (local states that reward XP)
  const [goals, setGoals] = useState([
    { id: 'g1', title: 'Solve 1 LeetCode daily coding challenge', xp: 50, done: false },
    { id: 'g2', title: 'Record Analog Electronics lecture', xp: 30, done: false },
    { id: 'g3', title: 'Simulate virtual lab cantilever experiment', xp: 60, done: false },
    { id: 'g4', title: 'Audit resume matching score on Google target', xp: 40, done: false },
  ]);

  const handleGoalToggle = (id: string, done: boolean, xp: number) => {
    if (done) return; // cannot un-complete for infinite XP
    setGoals(prev => prev.map(g => g.id === id ? { ...g, done: true } : g));
    addXP(xp);
  };

  // Math calculation for attendance
  const currentPercentage = conducted > 0 ? (attended / conducted) * 100 : 0;
  
  const calculatePrediction = () => {
    const targetFraction = target / 100;
    if (currentPercentage >= target) {
      // How many can I miss?
      // A / (C + X) >= targetFraction => A/targetFraction >= C + X => X <= A/targetFraction - C
      const maxMiss = Math.floor(attended / targetFraction - conducted);
      return {
        safe: true,
        count: maxMiss >= 0 ? maxMiss : 0,
        message: maxMiss > 0 
          ? `You can safely miss the next ${maxMiss} classes.` 
          : `You are exactly on the boundary. Do not miss any classes!`
      };
    } else {
      // How many to attend consecutively?
      // (A + Y) / (C + Y) >= targetFraction => A + Y >= targetFraction*C + targetFraction*Y => Y*(1 - targetFraction) >= targetFraction*C - A
      // Y >= (targetFraction*C - A) / (1 - targetFraction)
      const needAttend = Math.ceil((targetFraction * conducted - attended) / (1 - targetFraction));
      return {
        safe: false,
        count: needAttend >= 0 ? needAttend : 0,
        message: `You must attend the next ${needAttend} classes consecutively to clear shortage.`
      };
    }
  };

  const prediction = calculatePrediction();

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Welcome Banner */}
      <div style={{
        background: 'var(--primary-gradient)',
        borderRadius: 'var(--border-radius-lg)',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)'
      }} className="glass">
        <div className="glow-accent" style={{ right: '10%', top: '-20px' }}></div>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem', color: '#ffffff' }}>
            Welcome back, Engineer {user.name.split(' ')[0]}!
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.95rem', marginBottom: '1rem', lineHeight: '1.5' }}>
            Your current GPA sits at <strong style={{ color: '#00ffcc' }}>{user.cgpa}</strong>, and you've locked in <strong>{user.credits}</strong> credits. Keep your streak active to unlock weekly mock interviews!
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button onClick={incrementStreak} className="btn-primary" style={{ background: '#ffffff', color: '#6366f1', boxShadow: 'none' }}>
              <Sparkles size={16} /> Claim Daily Reward (+100 XP)
            </button>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.15)',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '0.85rem'
            }}>
              Streak: {streak} Days
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="dashboard-grid">
        
        {/* Semester Survival Overview card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '320px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3>Semester Survival</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SEM {user.semester}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flex: 1, gap: '1rem' }}>
            
            {/* Attendance indicator */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div className="circular-progress" style={{
                background: `conic-gradient(var(${user.attendance >= 75 ? '--success' : '--error'}) ${user.attendance * 3.6}deg, var(--bg-tertiary) 0deg)`
              }}>
                <div style={{
                  position: 'absolute',
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span className="circular-value" style={{ color: user.attendance >= 75 ? 'var(--success)' : 'var(--error)' }}>
                    {user.attendance}%
                  </span>
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Attendance</span>
            </div>

            {/* CGPA Indicator */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div className="circular-progress" style={{
                background: `conic-gradient(var(--info) ${user.cgpa * 36}deg, var(--bg-tertiary) 0deg)`
              }}>
                <div style={{
                  position: 'absolute',
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span className="circular-value" style={{ color: 'var(--info)' }}>
                    {user.cgpa}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>CGPA Index</span>
            </div>

          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Degree Credits (92 / 120 Completed)</span>
              <span style={{ fontWeight: 'bold' }}>76.6%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: '76.6%', height: '100%', background: 'var(--secondary-gradient)', borderRadius: '4px' }}></div>
            </div>
          </div>
        </div>

        {/* Attendance Predictor card */}
        <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h3>Smart Attendance Predictor</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Avoid shortages before internal exams. Select course, update your current count and estimate safety margins.
            </p>
          </div>

          <div className="form-row form-row-2">
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Course / Topic</label>
              <select 
                value={selectedCourse}
                onChange={e => setSelectedCourse(e.target.value)}
                className="input-field"
              >
                <option value="CS 302: Operating Systems">CS 302: Operating Systems</option>
                <option value="CS 304: Compiler Design">CS 304: Compiler Design</option>
                <option value="EE 210: Signals & Systems">EE 210: Signals & Systems</option>
                <option value="MA 301: Numerical Methods">MA 301: Numerical Methods</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Required Threshold</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="range" 
                  min="60" 
                  max="90" 
                  className="input-field" 
                  style={{ flex: 1, padding: 0 }}
                  value={target}
                  onChange={e => setTarget(Number(e.target.value))}
                />
                <span style={{ fontWeight: 'bold', width: '40px', textAlign: 'right' }}>{target}%</span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            background: 'rgba(0,0,0,0.1)',
            padding: '1rem',
            borderRadius: '8px'
          }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Classes Attended</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button 
                  onClick={() => setAttended(prev => Math.max(0, prev - 1))}
                  className="btn-secondary" style={{ padding: '0.2rem 0.5rem' }}
                >-</button>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', width: '30px', textAlign: 'center' }}>{attended}</span>
                <button 
                  onClick={() => setAttended(prev => Math.min(conducted, prev + 1))}
                  className="btn-secondary" style={{ padding: '0.2rem 0.5rem' }}
                >+</button>
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Total Classes Held</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button 
                  onClick={() => setConducted(prev => {
                    const next = Math.max(1, prev - 1);
                    if (attended > next) setAttended(next);
                    return next;
                  })}
                  className="btn-secondary" style={{ padding: '0.2rem 0.5rem' }}
                >-</button>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', width: '30px', textAlign: 'center' }}>{conducted}</span>
                <button 
                  onClick={() => setConducted(prev => prev + 1)}
                  className="btn-secondary" style={{ padding: '0.2rem 0.5rem' }}
                >+</button>
              </div>
            </div>
          </div>

          {/* Predictor output alert */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            padding: '1rem',
            borderRadius: '8px',
            background: prediction.safe ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
            border: `1px solid var(${prediction.safe ? '--success' : '--error'})`
          }}>
            <AlertCircle size={20} style={{ color: `var(${prediction.safe ? '--success' : '--error'})`, marginTop: '2px', flexShrink: 0 }} />
            <div>
              <h4 style={{ color: `var(${prediction.safe ? '--success' : '--error'})`, marginBottom: '0.25rem' }}>
                {prediction.safe ? 'Attendance in Safe Zone' : 'Shortage Warning!'} ({currentPercentage.toFixed(1)}% Current)
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                {prediction.message} Your target requires a minimum ratio of {attended}/{conducted} classes.
              </p>
            </div>
          </div>
        </div>

        {/* Timetable card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Today's Timetable</h3>
            <Calendar size={18} style={{ color: 'var(--primary)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { time: '09:00 AM', duration: '1 Hr', title: 'Compiler Construction (Lec)', room: 'Room 304', active: false },
              { time: '10:15 AM', duration: '1 Hr', title: 'Operating Systems Lab', room: 'Computing Center 2', active: true },
              { time: '12:00 PM', duration: '1 Hr', title: 'Signals and Systems (Tut)', room: 'Annex Hall A', active: false },
              { time: '02:30 PM', duration: '2 Hr', title: 'Placement Aptitude Prep', room: 'Seminar Auditorium', active: false }
            ].map((slot, idx) => (
              <div key={idx} style={{
                display: 'flex',
                gap: '1rem',
                padding: '0.6rem 0.8rem',
                background: slot.active ? 'var(--primary-glow)' : 'rgba(255,255,255,0.01)',
                borderLeft: `3px solid ${slot.active ? 'var(--primary)' : 'var(--border-color)'}`,
                borderTop: '1px solid var(--border-color)',
                borderRight: '1px solid var(--border-color)',
                borderBottom: '1px solid var(--border-color)',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{slot.time}</span>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{slot.duration}</span>
                </div>
                <div>
                  <h5 style={{ fontWeight: '500', fontSize: '0.85rem' }}>{slot.title}</h5>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{slot.room}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Study Goals (rewards XP) */}
        <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h3>Gamified Daily Study Goals</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Complete core actions to increment your character Level. Checked goals deposit XP points instantly.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {goals.map(goal => (
              <div
                key={goal.id}
                onClick={() => handleGoalToggle(goal.id, goal.done, goal.xp)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.8rem 1rem',
                  background: goal.done ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${goal.done ? 'var(--success)' : 'var(--border-color)'}`,
                  borderRadius: '8px',
                  cursor: goal.done ? 'default' : 'pointer',
                  opacity: goal.done ? 0.75 : 1,
                  transition: 'var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px',
                    border: `2px solid ${goal.done ? 'var(--success)' : 'var(--text-muted)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: goal.done ? 'var(--success)' : 'transparent'
                  }}>
                    {goal.done && <Check size={14} style={{ color: '#ffffff' }} />}
                  </div>
                  <span style={{
                    fontSize: '0.9rem',
                    textDecoration: goal.done ? 'line-through' : 'none',
                    color: goal.done ? 'var(--text-muted)' : 'var(--text-primary)',
                    fontWeight: '500'
                  }}>
                    {goal.title}
                  </span>
                </div>
                <span style={{
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '4px',
                  background: 'var(--primary-glow)',
                  color: 'var(--primary)',
                  fontWeight: '600'
                }}>
                  +{goal.xp} XP
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
