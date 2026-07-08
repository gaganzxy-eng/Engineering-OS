import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  School, MapPin, Send, Book
} from 'lucide-react';

export const CampusView: React.FC = () => {
  const { addXP } = useApp();
  const [campusSubTab, setCampusSubTab] = useState<'concierge' | 'lost' | 'books'>('concierge');

  // --- CAMPUS CONCIERGE STATES ---
  const [campusChatInput, setCampusChatInput] = useState('');
  const [campusMessages, setCampusMessages] = useState([
    { sender: 'assistant', text: 'Hi! I am the IIT Hyderabad Campus Concierge. Ask me about class locations, bus timings, club inductions, exams schedules, or holiday lists.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // --- LOST & FOUND STATES ---
  const [lostItems, setLostItems] = useState([
    { id: 'l1', name: 'Scientific Calculator Casio 991MS', location: 'Cafeteria block', status: 'Lost', date: '2026-07-06' },
    { id: 'l2', name: 'Engineering Graphics Drafting Board', location: 'Drawing Hall 2', status: 'Found', date: '2026-07-05' }
  ]);
  const [newLostName, setNewLostName] = useState('');
  const [newLostLoc, setNewLostLoc] = useState('');
  const [newLostStatus, setNewLostStatus] = useState<'Lost' | 'Found'>('Lost');

  // --- BOOK EXCHANGE STATES ---
  const [exchangeBooks, setExchangeBooks] = useState([
    { id: 'b1', title: 'Advanced Engineering Mathematics (Kreyzig)', owner: 'Rohan Deshmukh', type: 'Exchange for Sem 6 books', contact: 'rohan.d@college.edu' },
    { id: 'b2', title: 'Introduction to VLSI Circuits', owner: 'Neha Gupta', type: 'Selling for ₹400', contact: 'neha.g@college.edu' }
  ]);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookType, setNewBookType] = useState('Exchange');
  const [newBookContact, setNewBookContact] = useState('');

  const handleSendCampusMessage = (textToSend?: string) => {
    const text = textToSend || campusChatInput;
    if (!text) return;

    setCampusMessages(prev => [...prev, { sender: 'user', text }]);
    if (!textToSend) setCampusChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lowerText = text.toLowerCase();
      if (lowerText.includes('bus') || lowerText.includes('timing') || lowerText.includes('shuttle')) {
        reply = 'Campus Shuttle Timetable:\n- Morning slots: 08:00 AM to 10:30 AM (every 10 mins from Hostels to Academic Block).\n- Evening slots: 05:00 PM to 08:30 PM (every 15 mins).';
      } else if (lowerText.includes('exam') || lowerText.includes('date')) {
        reply = 'Semester 6 End-Semester Examinations are scheduled to start from November 16, 2026. The detailed datasheet will be published on the portal next week.';
      } else if (lowerText.includes('holiday') || lowerText.includes('vacation')) {
        reply = 'Upcoming College Holidays:\n- Independence Day: August 15, 2026 (Saturday)\n- Dussehra break: October 20 to October 25, 2026';
      } else if (lowerText.includes('club') || lowerText.includes('recruit')) {
        reply = 'Club Recruitment notices:\n- RoboCon Club: Inductions starting tomorrow at 06:00 PM (CAD Lab).\n- Developer Group: Hackathons onboarding opens this Friday.';
      } else {
        reply = 'I am scanning the college administrative server... Today class is scheduled normally, next faculty meet is on Friday. Let me know if you need specific bus routes or hostel guidelines!';
      }

      setCampusMessages(prev => [...prev, { sender: 'assistant', text: reply }]);
      setIsTyping(false);
      addXP(25);
    }, 1200);
  };

  const handleRegisterLostItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLostName || !newLostLoc) return;
    setLostItems(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newLostName,
        location: newLostLoc,
        status: newLostStatus,
        date: new Date().toISOString().split('T')[0]
      }
    ]);
    setNewLostName('');
    setNewLostLoc('');
    addXP(30);
    alert('Lost & Found catalog updated. Other campus users will see this listing.');
  };

  const handleRegisterBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle || !newBookContact) return;
    setExchangeBooks(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        title: newBookTitle,
        owner: 'Pranav Sharma',
        type: newBookType === 'Exchange' ? 'Exchange for other textbooks' : `Selling for ₹${newBookType}`,
        contact: newBookContact
      }
    ]);
    setNewBookTitle('');
    setNewBookContact('');
    addXP(40);
    alert('Book added to peer exchange registry.');
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Sub menu */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.5rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'concierge', label: 'Campus AI Concierge', icon: <School size={16} /> },
          { id: 'lost', label: 'Lost & Found Ledger', icon: <MapPin size={16} /> },
          { id: 'books', label: 'Peer Book Exchange', icon: <Book size={16} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setCampusSubTab(tab.id as any)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: campusSubTab === tab.id ? 'var(--primary-glow)' : 'transparent',
              color: campusSubTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: campusSubTab === tab.id ? 'bold' : 'normal',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- SUB-TAB: CONCIERGE CHAT --- */}
      {campusSubTab === 'concierge' && (
        <div className="glass-card" style={{ height: '500px', display: 'flex', flexDirection: 'column', padding: 0 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.8rem 1.25rem',
            borderBottom: '1px solid var(--border-color)',
            background: 'rgba(0,0,0,0.1)'
          }}>
            <School size={18} style={{ color: 'var(--primary)' }} />
            <div>
              <h4 style={{ fontSize: '0.95rem' }}>Campus Concierge chatbot</h4>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Connected to college admin databases</span>
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {campusMessages.map((msg, idx) => (
              <div 
                key={idx} 
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%'
                }}
              >
                <div style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '12px',
                  background: msg.sender === 'user' ? 'var(--primary-gradient)' : 'rgba(255, 255, 255, 0.03)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-line'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '4px', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <div className="wave-bar" style={{ width: '4px', height: '8px', animation: 'wave 0.8s infinite' }}></div>
                <div className="wave-bar" style={{ width: '4px', height: '8px', animation: 'wave 0.8s infinite 0.2s' }}></div>
                <div className="wave-bar" style={{ width: '4px', height: '8px', animation: 'wave 0.8s infinite 0.4s' }}></div>
              </div>
            )}
          </div>

          {/* Quick Suggestions */}
          <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', overflowX: 'auto', background: 'rgba(0,0,0,0.05)' }}>
            {[
              'Today shuttle bus timings',
              'Exam dates datasheet schedule',
              ' Robocon club induction locations',
              'List of holidays this semester'
            ].map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendCampusMessage(sug)}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-color)',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '20px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {sug}
              </button>
            ))}
          </div>

          <form 
            onSubmit={e => { e.preventDefault(); handleSendCampusMessage(); }}
            style={{
              display: 'flex',
              padding: '0.8rem',
              borderTop: '1px solid var(--border-color)',
              gap: '0.5rem'
            }}
          >
            <input
              type="text"
              placeholder="Ask anything about college maps or services..."
              className="input-field"
              value={campusChatInput}
              onChange={e => setCampusChatInput(e.target.value)}
            />
            <button type="submit" className="btn-primary" style={{ padding: '0.6rem' }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* --- SUB-TAB: LOST & FOUND --- */}
      {campusSubTab === 'lost' && (
        <div className="dashboard-grid">
          
          {/* Active items ledger */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Lost & Found Registry</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Check items found by peers across buildings, or report items you lost.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {lostItems.map(item => (
                <div key={item.id} style={{
                  padding: '0.8rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h5 style={{ fontWeight: '500' }}>{item.name}</h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location: {item.location} • Added: {item.date}</span>
                  </div>
                  <span style={{
                    fontSize: '0.7rem',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    background: item.status === 'Lost' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                    color: item.status === 'Lost' ? 'var(--error)' : 'var(--success)'
                  }}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Report new item */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Register Item</h3>
            <form onSubmit={handleRegisterLostItem} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Item Description</label>
                <input
                  type="text"
                  placeholder="e.g. Casio Calculator..."
                  className="input-field"
                  value={newLostName}
                  onChange={e => setNewLostName(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Estimated Building Location</label>
                <input
                  type="text"
                  placeholder="e.g. Cafeteria block..."
                  className="input-field"
                  value={newLostLoc}
                  onChange={e => setNewLostLoc(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Status</label>
                <select 
                  className="input-field"
                  value={newLostStatus}
                  onChange={e => setNewLostStatus(e.target.value as any)}
                >
                  <option value="Lost">I Lost This Item</option>
                  <option value="Found">I Found This Item</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.25rem' }}>
                Register Report
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: BOOK EXCHANGE --- */}
      {campusSubTab === 'books' && (
        <div className="dashboard-grid">
          
          {/* Books catalog */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Peer Book Exchange Registry</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Buy second-hand engineering books from seniors, or trade your old semester notes.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {exchangeBooks.map(book => (
                <div key={book.id} style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{book.title}</h4>
                    <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem', background: 'var(--primary-glow)', color: 'var(--primary)', borderRadius: '4px', fontWeight: '600' }}>
                      {book.type}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Owner: {book.owner}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--info)' }}>{book.contact}</span>
                    <button 
                      onClick={() => alert(`Contacting ${book.owner} via campus email hooks!`)}
                      className="btn-secondary" 
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                    >
                      Connect Owner
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* List new book */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>Trade Textbook</h3>
            <form onSubmit={handleRegisterBook} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Book Title</label>
                <input
                  type="text"
                  placeholder="e.g. Kreyzig Maths..."
                  className="input-field"
                  value={newBookTitle}
                  onChange={e => setNewBookTitle(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Deal Type</label>
                <select 
                  className="input-field"
                  value={newBookType}
                  onChange={e => setNewBookType(e.target.value)}
                >
                  <option value="Exchange">Exchange for other books</option>
                  <option value="200">Sell for ₹200</option>
                  <option value="400">Sell for ₹400</option>
                  <option value="600">Sell for ₹600</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Email / Contact details</label>
                <input
                  type="email"
                  placeholder="e.g. name@college.edu..."
                  className="input-field"
                  value={newBookContact}
                  onChange={e => setNewBookContact(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.25rem' }}>
                Post Listing
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
