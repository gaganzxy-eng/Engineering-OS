import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, Trash2 } from 'lucide-react';

export const AdminView: React.FC = () => {
  const { addXP } = useApp();
  const [isAdminPro, setIsAdminPro] = useState(false);
  const [activeTab, setActiveTab] = useState<'analytics' | 'billing' | 'moderation' | 'apis'>('analytics');

  // Course administration simulator
  const [courses, setCourses] = useState([
    { code: 'CS 302', name: 'Operating Systems', requests: 4320 },
    { code: 'EE 210', name: 'Signals & Systems', requests: 2890 },
    { code: 'MA 301', name: 'Numerical Methods', requests: 1250 }
  ]);
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode || !newName) return;
    setCourses(prev => [...prev, { code: newCode, name: newName, requests: 0 }]);
    setNewCode('');
    setNewName('');
    addXP(30);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Overview stats header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1rem'
      }} className="dashboard-grid">
        {[
          { label: 'Active Students', val: '12,450', change: '+12.4% MoM' },
          { label: 'AI Prompt Tokens', val: '43.2M', change: '84.2% completion' },
          { label: 'API Expenditure', val: '$324.90', change: 'Within budget limits' },
          { label: 'Subscription Revenue', val: '₹1.84L', change: '+22.5% this week' }
        ].map((stat, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '1rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stat.label}</span>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: '0.25rem 0' }}>{stat.val}</p>
            <span style={{ fontSize: '0.7rem', color: 'var(--success)' }}>{stat.change}</span>
          </div>
        ))}
      </div>

      {/* Admin Tab Switcher */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.5rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'analytics', label: 'AI Usage & Tokens' },
          { id: 'billing', label: 'Billing & Stripe Simulation' },
          { id: 'moderation', label: 'Moderation & Databases' },
          { id: 'apis', label: 'Developer API Specs' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: activeTab === tab.id ? 'var(--primary-glow)' : 'transparent',
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- SUB-TAB: AI ANALYTICS --- */}
      {activeTab === 'analytics' && (
        <div className="dashboard-grid">
          
          {/* LLM Distribution Graph */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>LLM Allocation & Usage</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Distribution of query volumes parsed by LLM endpoints.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'Google Gemini Pro (OCR & Equations)', percent: 45, color: 'var(--info)' },
                { name: 'Anthropic Claude 3.5 Sonnet (Lab record procedures)', percent: 35, color: 'var(--primary)' },
                { name: 'OpenAI GPT-4o (Placement Mock Interviews)', percent: 20, color: 'var(--success)' }
              ].map((llm, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>{llm.name}</span>
                    <strong>{llm.percent}%</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${llm.percent}%`, height: '100%', background: llm.color, borderRadius: '4px' }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'rgba(0,0,0,0.1)',
              padding: '1rem',
              borderRadius: '8px',
              fontSize: '0.85rem',
              border: '1px solid var(--border-color)',
              marginTop: '0.5rem'
            }}>
              <h5 style={{ marginBottom: '0.25rem' }}>LLM Allocator Guidelines:</h5>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Gemini handles visual diagram parsing. Claude processes step-by-step math derivations and reports coding compile outputs.
              </p>
            </div>
          </div>

          {/* System logs */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Administrative Logs</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
              {[
                { time: '10:15:32', log: 'Gemini OCR laser-scan integrals call PASS' },
                { time: '10:14:02', log: 'User Pranav Sharma updated CGPA index to 8.74' },
                { time: '10:12:44', log: 'Audio WAV transcriber whisper model response OK' },
                { time: '10:10:05', log: 'Stripe webhook hook checkout validation code #302' },
                { time: '10:08:21', log: 'Autogenerated Cantilever mechanical graph compiled' }
              ].map((log, idx) => (
                <div key={idx} style={{
                  padding: '0.5rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem'
                }}>
                  <span style={{ color: 'var(--primary)' }}>[{log.time}]</span> {log.log}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* --- SUB-TAB: STRIPE BILLING --- */}
      {activeTab === 'billing' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Award size={48} style={{ color: isAdminPro ? 'var(--success)' : 'var(--text-muted)', alignSelf: 'center' }} />
            
            <div>
              <h3>Upgrade to Engineering OS Pro Edition</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Gain access to unlimited OCR equation scans, real-time code execution terminals, high-speed LLM processing, and unlimited audio records.
              </p>
            </div>

            <div style={{
              background: 'rgba(0,0,0,0.15)',
              padding: '1.25rem',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              margin: '0.5rem 0'
            }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MOCK STRIPE SUBSCRIPTION</p>
              <h2 style={{ margin: '0.25rem 0', color: 'var(--primary)' }}>₹299 / Month</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Secure checkout with OAuth hooks & token safeguards</span>
            </div>

            <button 
              onClick={() => {
                setIsAdminPro(!isAdminPro);
                addXP(80);
                alert(isAdminPro ? 'Downgraded to Basic tier.' : 'Upgraded to Premium plan successfully! Stripe webhook verified.');
              }}
              className="btn-primary" 
              style={{ alignSelf: 'center', background: isAdminPro ? 'var(--error)' : 'var(--primary-gradient)', boxShadow: 'none' }}
            >
              {isAdminPro ? 'Cancel Premium Plan' : 'Pay ₹299 with Stripe'}
            </button>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: COURSE MODERATION --- */}
      {activeTab === 'moderation' && (
        <div className="dashboard-grid">
          
          {/* Active Course List */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Course & Subject Registers</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Manage active courses linked to prompt translation maps.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {courses.map(course => (
                <div key={course.code} style={{
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{course.code}: {course.name}</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Prompt counts: {course.requests} queries</span>
                  </div>
                  <button 
                    onClick={() => setCourses(prev => prev.filter(c => c.code !== course.code))}
                    style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add course */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Add New Subject</h3>
            <form onSubmit={handleAddCourse} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Subject Code</label>
                <input
                  type="text"
                  placeholder="e.g. ME 303..."
                  className="input-field"
                  value={newCode}
                  onChange={e => setNewCode(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Course Name</label>
                <input
                  type="text"
                  placeholder="e.g. Fluid Mechanics..."
                  className="input-field"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                Register Subject
              </button>
            </form>
          </div>

        </div>
      )}

      {/* --- SUB-TAB: DEVELOPER API SPECS --- */}
      {activeTab === 'apis' && (
        <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <h3>Developer API Integration Specifications</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Backend REST API endpoint schemas designed for FastAPI and OAuth connections.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '420px', overflowY: 'auto' }}>
            {[
              {
                method: 'POST',
                path: '/api/v1/auth/otp/send',
                desc: 'Dispatches a 4-digit verification code to the target college email domain.',
                req: '{\n  "email": "student@college.edu"\n}',
                res: '{\n  "status": "dispatched",\n  "expires_in": 300\n}'
              },
              {
                method: 'POST',
                path: '/api/v1/auth/otp/verify',
                desc: 'Validates code digits and signs a JWT session cookie.',
                req: '{\n  "email": "student@college.edu",\n  "code": "2026"\n}',
                res: '{\n  "token": "ey...",\n  "expires_at": 1792490000\n}'
              },
              {
                method: 'GET',
                path: '/api/v1/tutor/chat/stream',
                desc: 'Streams LLM completions using Server-Sent Events (SSE) representing syllabus queries.',
                req: '?query=explain+laplace&lang=Telugu',
                res: 'event: message\ndata: {"chunk": "లాప్లాస్"}\n\nevent: done\ndata: {}'
              },
              {
                method: 'POST',
                path: '/api/v1/ocr/whiteboard',
                desc: 'Processes whiteboard images using PaddleOCR and extracts Latex formulas.',
                req: 'Multipart Form Data: file (Image)',
                res: '{\n  "latex": "\\\\int_{a}^{b} f(x)dx",\n  "text": "Gaussian limits"\n}'
              },
              {
                method: 'POST',
                path: '/api/v1/lecture/transcribe',
                desc: 'Processes lecture audio through Whisper API and filters voices using speaker diarization.',
                req: 'Multipart Form Data: file (Audio/WAV)',
                res: '{\n  "segments": [\n    {"speaker": "Prof. Sharma", "text": "voltage gain Av = -Rc/re"}\n  ]\n}'
              }
            ].map((api, idx) => (
              <div key={idx} style={{
                padding: '1rem',
                background: 'rgba(0,0,0,0.15)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 'bold',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    background: api.method === 'POST' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(6, 182, 212, 0.15)',
                    color: api.method === 'POST' ? 'var(--success)' : 'var(--info)'
                  }}>
                    {api.method}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 'bold' }}>{api.path}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{api.desc}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>REQUEST SCHEMA</span>
                    <pre style={{ padding: '0.5rem', background: '#00000030', border: '1px solid var(--border-color)', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{api.req}</pre>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>RESPONSE SCHEMA</span>
                    <pre style={{ padding: '0.5rem', background: '#00000030', border: '1px solid var(--border-color)', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#22c55e' }}>{api.res}</pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
