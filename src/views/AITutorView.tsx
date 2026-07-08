import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, Volume2, Image as ImageIcon, BookMarked, 
  Send, Sparkles, FileText, RefreshCw, Play, Square, Globe, FileDown,
  CheckCircle, HelpCircle, Award
} from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

export const AITutorView: React.FC = () => {
  const { addXP, addNote, unlockAchievement, leaderboard, submitQuizScore, user } = useApp();
  const [subTab, setSubTab] = useState<'chat' | 'transcribe' | 'ocr' | 'formulas' | 'quiz'>('chat');

  // --- AI CHAT STATE ---
  const [chatInput, setChatInput] = useState('');
  const [chatLanguage, setChatLanguage] = useState('English');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { sender: 'assistant', text: 'Hello! I am your Engineering OS AI Study Buddy. Ask me any numericals, syllabus queries, circuit explanations, or type formulas to translate. What are we studying today?', time: '04:12 PM' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // --- LECTURE TRANSCRIBER STATE ---
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [transcriptSegments, setTranscriptSegments] = useState<Array<{ speaker: string, text: string }>>([]);
  const [transcribeStep, setTranscribeStep] = useState<'idle' | 'recording' | 'processing' | 'done'>('idle');
  const recordInterval = useRef<any>(null);

  // --- OCR SCANNER STATE ---
  const [ocrStep, setOcrStep] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [ocrSample, setOcrSample] = useState<'math' | 'circuit' | 'whiteboard'>('math');
  const [ocrResult, setOcrResult] = useState<{ text: string; components?: string[]; latex?: string }>({ text: '' });

  // --- FORMULA ASSISTANT STATE ---
  const [formulaSearch, setFormulaSearch] = useState('');

  // --- ADAPTIVE AI QUIZ STATES ---
  const [quizTopic, setQuizTopic] = useState('Control Systems');
  const [quizDifficulty, setQuizDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [quizStep, setQuizStep] = useState<'setup' | 'loading' | 'active' | 'summary'>('setup');
  const [currentQuizQIndex, setCurrentQuizQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const mockQuizzes = {
    'Control Systems': [
      { q: 'Which of the following describes a closed-loop system?', options: ['Insensitive to disturbances', 'Includes feedback signal path (Correct)', 'Higher speed of response', 'Simpler design'], correct: 1 },
      { q: 'The transfer function of a system is given by C(s)/R(s) = 1/(Ts + 1). What is its steady state gain?', options: ['0', '1 (Correct)', 'T', '1/T'], correct: 1 },
      { q: 'For stability in continuous systems, where must closed-loop poles lie in the s-plane?', options: ['Right Half Plane', 'Origin', 'Left Half Plane (Correct)', 'Imaginary axis boundary'], correct: 2 },
      { q: 'What is the phase margin of a marginally stable control system?', options: ['-180 degrees', '0 (Correct) degrees', '90 degrees', '180 degrees'], correct: 1 }
    ],
    'VLSI Circuits': [
      { q: 'Which type of transistor is commonly fabricated in modern CMOS technology?', options: ['BJT', 'MOSFET (Correct)', 'JFET', 'MESFET'], correct: 1 },
      { q: 'What is the relative channel noise component in short-channel devices?', options: ['Negligible', 'Larger than long-channel (Correct)', 'Smaller than long-channel', 'Identical'], correct: 1 },
      { q: 'Why is copper preferred over aluminum for CMOS interconnect wiring?', options: ['Lower resistance & higher electromigration limits (Correct)', 'Higher resistivity', 'Easier to etch dry', 'Does not require barrier layer'], correct: 0 }
    ]
  };

  // --- MOCK CHAT ACTIONS ---
  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || chatInput;
    if (!text) return;
    
    const userMsg: ChatMessage = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages(prev => [...prev, userMsg]);
    if (!textToSend) setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiText = '';
      if (text.toLowerCase().includes('laplace')) {
        aiText = chatLanguage === 'Telugu' 
          ? 'లాప్లాస్ ట్రాన్స్ఫార్మ్ (Laplace Transform) అనేది ఒక ఫంక్షన్ f(t) ని టైమ్ డొమైన్ నుండి కాంప్లెక్స్ ఫ్రీక్వెన్సీ డొమైన్ s లోనికి మార్చే గణిత పద్ధతి. f(s) = ∫[0 to ∞] e^(-st) f(t) dt.'
          : 'The Laplace Transform converts a time-domain function f(t) into a complex s-domain function: L{f(t)} = F(s) = ∫ f(t) e^(-st) dt. This makes differential equations simpler algebraic operations.';
      } else if (text.toLowerCase().includes('mcq') || text.toLowerCase().includes('quiz')) {
        aiText = 'Here is a quick MCQ quiz on Cryptography:\n\n1. Which key is used in Symmetric Cryptography for decryption?\n   A) Public Key\n   B) Shared Secret Key (Correct)\n   C) Private Key\n   D) Ephemeral Key\n\n2. What is the block size of AES encryption?\n   A) 64 bits  B) 128 bits (Correct)  C) 256 bits  D) 512 bits';
      } else if (chatLanguage === 'Telugu') {
        aiText = `సమాధానం (${chatLanguage}): ఇంజనీరింగ్ భావనలను సులభంగా అర్థం చేసుకోవడానికి మీ AI స్టడీ బడ్డీ ఎల్లప్పుడూ సిద్ధంగా ఉంటుంది!`;
      } else if (chatLanguage === 'Hindi') {
        aiText = `उत्तर (${chatLanguage}): इंजीनियरिंग अवधारणाओं को सरल हिंदी में समझाने के लिए आपका एआई स्टडी बडी तैयार है।`;
      } else {
        aiText = `Here is the step-by-step concept analysis:\n\n1. Core Principle: Engineering values are structured on physical conservation laws.\n2. Calculations: Always cross-verify dimensions.\n3. Application: Used globally in control feedback loops. Let me know if you want me to solve a specific numerical!`;
      }

      const aiMsg: ChatMessage = {
        sender: 'assistant',
        text: aiText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
      addXP(40);
    }, 1500);
  };

  // --- LECTURE TRANSCRIBER ACTIONS ---
  useEffect(() => {
    if (isRecording) {
      recordInterval.current = setInterval(() => {
        setRecordSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (recordInterval.current) {
        clearInterval(recordInterval.current);
      }
    }
    return () => {
      if (recordInterval.current) clearInterval(recordInterval.current);
    };
  }, [isRecording]);

  const handleStartRecording = () => {
    setTranscribeStep('recording');
    setRecordSeconds(0);
    setIsRecording(true);
    setTranscriptSegments([]);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setTranscribeStep('processing');
    
    setTimeout(() => {
      setTranscriptSegments([
        { speaker: 'Prof. Sharma', text: 'Good morning everyone. Today we are finishing our notes on Bipolar Junction Transistors, specifically Common Emitter configuration.' },
        { speaker: 'Prof. Sharma', text: 'Note down that the voltage gain Av is given by -Rc / re. The negative sign represents a 180-degree phase shift.' },
        { speaker: 'Student A', text: 'Professor, does the input resistance change if we bypass the emitter resistor?' },
        { speaker: 'Prof. Sharma', text: 'Excellent question. Yes, bypassing it boosts voltage gain but decreases input impedance.' }
      ]);
      setTranscribeStep('done');
      unlockAchievement('lecture_notes');
      addXP(80);
    }, 2000);
  };

  const handleSaveTranscriptAsNote = () => {
    addNote({
      title: `BJT Lecture Transcribed - ${new Date().toLocaleDateString()}`,
      content: transcriptSegments.map(s => `**${s.speaker}**: ${s.text}`).join('\n\n') + '\n\n**AI Smart Summary:** Covered Common Emitter configurations, voltage gain derivations, emitter bypass capacitor effects on impedance.',
      tags: ['Transcribed', 'Electronics']
    });
    alert('Transcribed lecture notes exported to Cloud Notes successfully!');
  };

  // --- OCR ACTIONS ---
  const handleOcrScan = () => {
    setOcrStep('scanning');
    
    setTimeout(() => {
      if (ocrSample === 'math') {
        setOcrResult({
          text: 'Parsed Integral Equation from whiteboard:',
          latex: '∫_{-∞}^{∞} e^{-x^2} dx = \\sqrt{\\pi}',
          components: ['Gaussian Integral', 'Limits: Negative infinity to Positive infinity', 'Standard Normalization value: sqrt(pi)']
        });
      } else if (ocrSample === 'circuit') {
        setOcrResult({
          text: 'Parsed Analog circuit layout:',
          components: [
            'Resistor R1 = 10 kΩ',
            'Capacitor C1 = 100 nF',
            'NPN Transistor (2N2222)',
            'DC Supply Vcc = +12V'
          ]
        });
      } else {
        setOcrResult({
          text: 'Smart Handwritten Notes conversion:',
          latex: 'V_{out} = V_{in} * \\frac{R_2}{R_1 + R_2}',
          components: [
            'Equation represents standard resistive potential divider formula.',
            'Linear relationship with input voltage V_in.'
          ]
        });
      }
      setOcrStep('done');
      addXP(60);
    }, 2500);
  };

  // --- QUIZ ACTIONS ---
  const handleGenerateQuiz = () => {
    setQuizStep('loading');
    setTimeout(() => {
      setQuizStep('active');
      setCurrentQuizQIndex(0);
      setSelectedOption(null);
      setQuizScore(0);
    }, 1500);
  };

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const questions = mockQuizzes[quizTopic as keyof typeof mockQuizzes] || mockQuizzes['Control Systems'];
    const currentQ = questions[currentQuizQIndex];

    if (idx === currentQ.correct) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    const questions = mockQuizzes[quizTopic as keyof typeof mockQuizzes] || mockQuizzes['Control Systems'];
    setSelectedOption(null);
    if (currentQuizQIndex < questions.length - 1) {
      setCurrentQuizQIndex(prev => prev + 1);
    } else {
      setQuizStep('summary');
      const finalPercentage = Math.round((quizScore / questions.length) * 100);
      submitQuizScore(finalPercentage);
    }
  };

  // --- FORMULA ASSISTANT CONTENT ---
  const formulasData = [
    { title: 'Fourier Transform', formula: 'F(ω) = ∫[-∞ to ∞] f(t) e^(-iωt) dt', area: 'Signal Processing', trick: 'Swaps time domains to frequency. Think of it as a prism splitting light into colors.' },
    { title: 'Maxwell\'s First Equation', formula: '∇ · D = ρ_v', area: 'Electromagnetics', trick: 'Gauss\'s Law: Total electric flux leaving a volume equals the enclosed charge.' },
    { title: 'Euler\'s Formula', formula: 'e^(iθ) = cos(θ) + i sin(θ)', area: 'Mathematics', trick: 'Connects exponential growth with trigonometric rotation in complex plane.' },
    { title: 'Nernst Equation', formula: 'E = E° - (RT/nF) ln(Q)', area: 'Chemistry / Materials', trick: 'Determines electrochemical cell potentials based on ion activity concentrations.' },
    { title: 'Shannon Entropy', formula: 'H(X) = - ∑ P(x_i) log2 P(x_i)', area: 'Information Theory', trick: 'Measures minimum bits needed to encode stream. Higher entropy = more randomness.' }
  ];

  const filteredFormulas = formulasData.filter(f => 
    f.title.toLowerCase().includes(formulaSearch.toLowerCase()) || 
    f.area.toLowerCase().includes(formulaSearch.toLowerCase())
  );

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Sub-Navigation Options */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.5rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'chat', label: 'AI Study Buddy', icon: <MessageSquare size={16} /> },
          { id: 'transcribe', label: 'Lecture Recorder', icon: <Volume2 size={16} /> },
          { id: 'ocr', label: 'OCR Scanner', icon: <ImageIcon size={16} /> },
          { id: 'formulas', label: 'Formula Sheets', icon: <BookMarked size={16} /> },
          { id: 'quiz', label: 'Adaptive Quiz', icon: <CheckCircle size={16} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSubTab(tab.id as any)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: subTab === tab.id ? 'var(--primary-glow)' : 'transparent',
              color: subTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: subTab === tab.id ? 'bold' : 'normal',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- SUB-TAB: STUDY BUDDY CHAT --- */}
      {subTab === 'chat' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <div className="glass-card" style={{ height: '520px', display: 'flex', flexDirection: 'column', padding: 0 }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.8rem 1.25rem',
              borderBottom: '1px solid var(--border-color)',
              background: 'rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} style={{ color: 'var(--primary)' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem' }}>Syllabus Copilot</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Adaptive GPT-4 / Claude-3.5 engine</span>
                </div>
              </div>

              {/* Language Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Globe size={14} style={{ color: 'var(--text-secondary)' }} />
                <select
                  value={chatLanguage}
                  onChange={e => setChatLanguage(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '0.8rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="English">English</option>
                  <option value="Telugu">తెలుగు (Telugu)</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Tamil">தமிழ் (Tamil)</option>
                </select>
              </div>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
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
                  <span style={{
                    fontSize: '0.65rem',
                    color: 'var(--text-muted)',
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    marginTop: '2px'
                  }}>
                    {msg.time}
                  </span>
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

            {/* Suggestions list */}
            <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', overflowX: 'auto', background: 'rgba(0,0,0,0.05)' }}>
              {[
                'Explain Laplace Transform like I am 10 years old',
                'Explain BJT configuration differences',
                'Generate 5 MCQs on Cryptography',
                'Write Maxwell 1st equation derivation steps'
              ].map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug)}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-color)',
                    padding: '0.4rem 0.75rem',
                    borderRadius: '20px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {sug}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form 
              onSubmit={e => { e.preventDefault(); handleSendMessage(); }}
              style={{
                display: 'flex',
                padding: '0.8rem',
                borderTop: '1px solid var(--border-color)',
                gap: '0.5rem',
                alignItems: 'center'
              }}
            >
              <input
                type="text"
                placeholder="Ask me any engineering concepts..."
                className="input-field"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ padding: '0.6rem 0.8rem' }}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: LECTURE TRANSCRIBER --- */}
      {subTab === 'transcribe' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
            <div>
              <h3>Smart Classroom Lecture Recorder</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '500px', margin: '0.5rem auto 0' }}>
                Record classroom lectures to automatically generate notes, structural speaker transcripts, keywords, mind maps and study flashcards.
              </p>
            </div>

            {/* Visualizer Area */}
            <div style={{
              width: '100%',
              maxWidth: '350px',
              height: '80px',
              background: 'rgba(0,0,0,0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              border: '1px solid var(--border-color)',
              position: 'relative'
            }}>
              {isRecording ? (
                <>
                  <div className="wave-bar" style={{ animationDelay: '0.1s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.3s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.5s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.2s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.4s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.6s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.1s' }}></div>
                  <div className="wave-bar" style={{ animationDelay: '0.3s' }}></div>
                  <span style={{
                    position: 'absolute',
                    bottom: '6px',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--error)',
                    fontWeight: 'bold'
                  }}>
                    RECORDING • {Math.floor(recordSeconds / 60)}:{(recordSeconds % 60).toString().padStart(2, '0')}
                  </span>
                </>
              ) : transcribeStep === 'processing' ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <RefreshCw size={24} className="animate-spin-slow" style={{ color: 'var(--primary)' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Processing audio, generating transcripts...</span>
                </div>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Microphone ready to capture</span>
              )}
            </div>

            {/* Buttons */}
            <div>
              {transcribeStep === 'idle' && (
                <button onClick={handleStartRecording} className="btn-primary">
                  <Play size={16} /> Start Recording
                </button>
              )}
              {transcribeStep === 'recording' && (
                <button onClick={handleStopRecording} className="btn-primary" style={{ background: 'var(--error)', boxShadow: 'none' }}>
                  <Square size={16} /> Stop & Transcribe
                </button>
              )}
              {transcribeStep === 'processing' && (
                <button className="btn-secondary" disabled>AI Summarizing...</button>
              )}
              {transcribeStep === 'done' && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={handleStartRecording} className="btn-secondary">
                    Record New
                  </button>
                  <button onClick={handleSaveTranscriptAsNote} className="btn-primary">
                    <FileDown size={16} /> Export to Cloud Notes
                  </button>
                </div>
              )}
            </div>

            {/* Transcript Output */}
            {transcriptSegments.length > 0 && (
              <div style={{ width: '100%', textAlign: 'left', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={18} style={{ color: 'var(--primary)' }} />
                  Generated Speaker Transcript
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {transcriptSegments.map((seg, idx) => (
                    <div key={idx} style={{
                      padding: '0.8rem',
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px'
                    }}>
                      <strong style={{
                        color: seg.speaker.includes('Prof') ? 'var(--primary)' : 'var(--info)',
                        fontSize: '0.85rem',
                        display: 'block',
                        marginBottom: '0.25rem'
                      }}>
                        {seg.speaker}
                      </strong>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        {seg.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- SUB-TAB: OCR SCANNER --- */}
      {subTab === 'ocr' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>AI OCR Whiteboard & Equations Scanner</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Extract equations, component diagrams, and text blocks directly from whiteboard images or handwritten pages.
              </p>
            </div>

            <div className="form-row form-row-3" style={{ background: 'rgba(0,0,0,0.1)', padding: '0.75rem', borderRadius: '8px' }}>
              {[
                { id: 'math', label: 'Gaussian Integral Formula' },
                { id: 'circuit', label: 'Analog Filter Schematic' },
                { id: 'whiteboard', label: 'Voltage Divider Diagram' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setOcrSample(opt.id as any);
                    setOcrStep('idle');
                  }}
                  style={{
                    padding: '0.5rem',
                    fontSize: '0.8rem',
                    border: `1px solid ${ocrSample === opt.id ? 'var(--primary)' : 'transparent'}`,
                    background: ocrSample === opt.id ? 'var(--primary-glow)' : 'transparent',
                    color: ocrSample === opt.id ? 'var(--primary)' : 'var(--text-secondary)',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div style={{
              height: '220px',
              background: '#090d16',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              {ocrStep === 'scanning' && <div className="laser-line"></div>}

              {ocrSample === 'math' && (
                <div style={{ padding: '2rem', fontFamily: 'var(--font-mono)', fontSize: '1.2rem', color: '#ffb938', border: '1px dashed #ffb93850', background: '#00000040' }}>
                  ʃ e^(-x²) dx from -∞ to +∞
                </div>
              )}
              {ocrSample === 'circuit' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', border: '1px dashed #00e5ff50', padding: '1rem', background: '#00000040' }}>
                  <span style={{ fontSize: '0.85rem', color: '#00e5ff' }}>[12V Vcc]----[ R1: 10K ]----+----[ C1: 100nF ]----[GND]</span>
                  <span style={{ fontSize: '0.85rem', color: '#00e5ff' }}>                            |</span>
                  <span style={{ fontSize: '0.85rem', color: '#00e5ff' }}>                       [ Transistor ]</span>
                </div>
              )}
              {ocrSample === 'whiteboard' && (
                <div style={{ padding: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '1rem', color: '#10b981', border: '1px dashed #10b98150', background: '#00000040' }}>
                  Vout = Vin * ( R2 / (R1 + R2) )
                </div>
              )}

              {ocrStep === 'scanning' && (
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 'bold' }}>
                  Scanning Image Components...
                </div>
              )}
            </div>

            <button onClick={handleOcrScan} className="btn-primary" style={{ justifyContent: 'center' }} disabled={ocrStep === 'scanning'}>
              {ocrStep === 'scanning' ? 'Running OCR Engine...' : 'Scan Selected Upload'}
            </button>

            {ocrStep === 'done' && (
              <div className="animate-fade-in" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h4 style={{ color: 'var(--success)' }}>Scan completed successfully!</h4>
                <p style={{ fontSize: '0.9rem' }}>{ocrResult.text}</p>
                {ocrResult.latex && (
                  <div style={{
                    background: 'rgba(0,0,0,0.2)',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--info)',
                    fontSize: '0.9rem',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span>{ocrResult.latex}</span>
                    <span style={{ fontSize: '0.65rem', padding: '0.2rem', background: 'var(--primary-glow)', color: 'var(--primary)', borderRadius: '4px', textTransform: 'uppercase' }}>LaTeX Formatted</span>
                  </div>
                )}
                {ocrResult.components && (
                  <div>
                    <h5 style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Extracted Metadata Checklist:</h5>
                    <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {ocrResult.components.map((c, i) => <li key={i} style={{ marginBottom: '0.2rem' }}>{c}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- SUB-TAB: FORMULA ASSISTANT --- */}
      {subTab === 'formulas' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Formula Sheets & Derivation Tricks</h3>
              <input
                type="text"
                placeholder="Search formula or area (e.g. signal, entropy)..."
                className="input-field"
                style={{ maxWidth: '280px' }}
                value={formulaSearch}
                onChange={e => setFormulaSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filteredFormulas.map((f, idx) => (
                <div key={idx} style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold' }}>{f.title}</h4>
                    <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', background: 'var(--primary-glow)', color: 'var(--primary)', borderRadius: '4px', height: 'fit-content' }}>
                      {f.area}
                    </span>
                  </div>
                  <div style={{
                    padding: '0.6rem 0.8rem',
                    background: 'rgba(0,0,0,0.15)',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--success)',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem',
                    border: '1px solid rgba(255, 255, 255, 0.02)'
                  }}>
                    {f.formula}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    <strong style={{ color: 'var(--info)' }}>Derivation Trick:</strong> {f.trick}
                  </p>
                </div>
              ))}
              {filteredFormulas.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', padding: '2rem' }}>
                  No formulas found matching that criteria.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: ADAPTIVE AI QUIZZES --- */}
      {subTab === 'quiz' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="dashboard-grid">
          
          {/* Quiz Container */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {quizStep === 'setup' && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'center', padding: '1rem' }}>
                <HelpCircle size={40} style={{ color: 'var(--primary)', alignSelf: 'center' }} />
                <div>
                  <h3>Adaptive Syllabus Quiz Generator</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    Test your understanding of complex subjects. Difficulty scales dynamically based on your correct answers.
                  </p>
                </div>

                <div className="form-row form-row-2">
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Syllabus Subject</label>
                    <select value={quizTopic} onChange={e => setQuizTopic(e.target.value)} className="input-field">
                      <option value="Control Systems">Control Systems (Sem 6)</option>
                      <option value="VLSI Circuits">VLSI Circuit Design (Sem 6)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Starting Difficulty</label>
                    <select value={quizDifficulty} onChange={e => setQuizDifficulty(e.target.value as any)} className="input-field">
                      <option value="easy">Easy (Conceptual)</option>
                      <option value="medium">Medium (Mathematical)</option>
                      <option value="hard">Hard (Analytical)</option>
                    </select>
                  </div>
                </div>

                <button onClick={handleGenerateQuiz} className="btn-primary" style={{ alignSelf: 'center', marginTop: '0.5rem' }}>
                  Generate Adaptive Quiz
                </button>
              </div>
            )}

            {quizStep === 'loading' && (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '3rem', textAlign: 'center' }}>
                <RefreshCw size={32} className="animate-spin-slow" style={{ color: 'var(--primary)' }} />
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>AI Syllabus Constructor Active</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Scanning university questions bank, balancing weights...</p>
                </div>
              </div>
            )}

            {quizStep === 'active' && (() => {
              const questions = mockQuizzes[quizTopic as keyof typeof mockQuizzes] || mockQuizzes['Control Systems'];
              const currentQ = questions[currentQuizQIndex];

              return (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>QUESTION {currentQuizQIndex + 1} OF {questions.length}</span>
                    <span style={{ textTransform: 'uppercase', color: 'var(--info)' }}>Difficulty: {quizDifficulty}</span>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(0,0,0,0.15)',
                    borderLeft: '4px solid var(--primary)',
                    borderRadius: '8px'
                  }}>
                    <h4 style={{ fontWeight: '500', lineHeight: '1.5' }}>{currentQ.q}</h4>
                  </div>

                  {/* Options List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {currentQ.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === currentQ.correct;
                      
                      let cardBg = 'rgba(255,255,255,0.02)';
                      let borderStyle = '1px solid var(--border-color)';
                      let textCol = 'var(--text-primary)';

                      if (selectedOption !== null) {
                        if (isCorrect) {
                          cardBg = 'rgba(16, 185, 129, 0.08)';
                          borderStyle = '1px solid var(--success)';
                          textCol = 'var(--success)';
                        } else if (isSelected) {
                          cardBg = 'rgba(239, 68, 68, 0.08)';
                          borderStyle = '1px solid var(--error)';
                          textCol = 'var(--error)';
                        }
                      }

                      return (
                        <div
                          key={idx}
                          onClick={() => handleOptionSelect(idx)}
                          style={{
                            padding: '0.8rem 1rem',
                            background: cardBg,
                            border: borderStyle,
                            borderRadius: '8px',
                            cursor: selectedOption !== null ? 'default' : 'pointer',
                            fontSize: '0.9rem',
                            color: textCol,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'var(--transition-fast)'
                          }}
                        >
                          <span>{opt}</span>
                          {selectedOption !== null && isCorrect && <CheckCircle size={16} />}
                        </div>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <button 
                      onClick={handleNextQuizQuestion} 
                      className="btn-primary" 
                      style={{ alignSelf: 'flex-end', marginTop: '0.5rem' }}
                    >
                      {currentQuizQIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </button>
                  )}
                </div>
              );
            })()}

            {quizStep === 'summary' && (
              <div className="animate-fade-in" style={{ textAlign: 'center', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Award size={48} style={{ color: 'var(--success)', alignSelf: 'center' }} />
                <div>
                  <h2 style={{ color: 'var(--success)' }}>Quiz Completed!</h2>
                  <p style={{ fontSize: '1rem', marginTop: '0.5rem' }}>
                    You scored <strong style={{ color: 'var(--primary)', fontSize: '1.3rem' }}>{quizScore} / {(mockQuizzes[quizTopic as keyof typeof mockQuizzes] || mockQuizzes['Control Systems']).length}</strong> questions correct.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Earned <strong style={{ color: 'var(--info)' }}>+{Math.round((quizScore / (mockQuizzes[quizTopic as keyof typeof mockQuizzes] || mockQuizzes['Control Systems']).length) * 100 * 5)} XP</strong>. Leaderboard ranks recalculated dynamically.
                  </p>
                </div>

                <button onClick={() => setQuizStep('setup')} className="btn-primary" style={{ alignSelf: 'center' }}>
                  Take Another Quiz
                </button>
              </div>
            )}
          </div>

          {/* Leaderboard panel */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>Campus Leaderboard</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Active global rankings of engineering students based on quiz accuracy scores.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {leaderboard.map((userRank, idx) => {
                const isCurrentUser = userRank.name === user.name;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.6rem 0.8rem',
                      background: isCurrentUser ? 'var(--primary-glow)' : 'rgba(255,255,255,0.01)',
                      border: `1px solid ${isCurrentUser ? 'var(--primary)' : 'var(--border-color)'}`,
                      borderRadius: '8px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        color: userRank.rank <= 3 ? 'var(--warning)' : 'var(--text-muted)',
                        width: '15px'
                      }}>
                        #{userRank.rank}
                      </span>
                      <div>
                        <p style={{ fontSize: '0.85rem', fontWeight: isCurrentUser ? 'bold' : '500' }}>
                          {userRank.name} {isCurrentUser && '(You)'}
                        </p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{userRank.college}</p>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--success)' }}>
                      {userRank.score}% Accuracy
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
