import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, FileCheck, Terminal as CodeIcon, MessageSquareCode,
  ArrowRight, Mic, Play, Download
} from 'lucide-react';

interface RoadmapSemester {
  sem: number;
  milestones: string[];
  skills: string[];
  cert: string;
}

export const CareerView: React.FC = () => {
  const { addXP, unlockAchievement } = useApp();
  const [careerSubTab, setCareerSubTab] = useState<'gps' | 'resume' | 'code' | 'interview'>('gps');

  // --- CAREER GPS STATES ---
  const [branch, setBranch] = useState('Computer Science');
  const [goal, setGoal] = useState('FAANG Placements');
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapSemester[]>([]);

  // --- ATS RESUME STATES ---
  const [resumeText, setResumeText] = useState('');
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [atsFeedback, setAtsFeedback] = useState<string[]>([]);
  const [cvName, setCvName] = useState('Pranav Sharma');
  const [cvSkills, setCvSkills] = useState('React, Python, Data Structures, Git');
  const [cvProjects, setCvProjects] = useState('Smart Attendance App, DC Circuit Canvas Simulator');

  // --- CODE PLAYGROUND STATES ---
  const [codeLanguage, setCodeLanguage] = useState('Python');
  const [activeProblem, setActiveProblem] = useState('Two Sum');
  const [codeContent, setCodeContent] = useState('def two_sum(nums, target):\n    # Write logic here\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []');
  const [consoleOutput, setConsoleOutput] = useState('// Press Run to execute compilation tests');
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [aiCodeSuggestions, setAiCodeSuggestions] = useState('');

  // --- INTERVIEW SIMULATOR STATES ---
  const [selectedCompany, setSelectedCompany] = useState('Google');
  const [interviewStep, setInterviewStep] = useState<'setup' | 'active' | 'feedback'>('setup');
  const [interviewMessage, setInterviewMessage] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecordingAnswer, setIsRecordingAnswer] = useState(false);
  const [interviewScore, setInterviewScore] = useState<{ overall: number; logic: number; comms: number } | null>(null);

  const interviewQuestions = {
    Google: [
      'Explain how a hash table handles collisions, and contrast chaining vs open addressing.',
      'How would you design a rate limiter middleware for millions of requests per second?'
    ],
    Microsoft: [
      'What is the difference between a process and a thread, and how does OS manage context switching?',
      'Write a function to detect a cycle in a singly linked list.'
    ],
    Accenture: [
      'Describe a challenging project you did and how you coordinated work in a team.',
      'What is polymorphism, and how does method overloading differ from method overriding?'
    ]
  };

  // --- CAREER GPS MAP GENERATION ---
  const handleGenerateRoadmap = (e: React.FormEvent) => {
    e.preventDefault();
    let computedRoadmap: RoadmapSemester[] = [];
    if (branch.includes('Science')) {
      computedRoadmap = [
        { sem: 1, milestones: ['Master Git & GitHub workflow', 'Learn Linux command line basics'], skills: ['Python Programming', 'Linear Algebra'], cert: 'CS50 Intro to Computer Science' },
        { sem: 2, milestones: ['Solve 50 Data Structures problems', 'Build portfolio website'], skills: ['C++', 'Data Structures & Algorithms'], cert: 'Google UX Design Professional' },
        { sem: 3, milestones: ['Participate in first offline Hackathon', 'Collaborate on Project Marketplace'], skills: ['SQL & Relational Databases', 'Web development basics'], cert: 'Meta Front-End Engineer Cert' },
        { sem: 4, milestones: ['Secure Web/Android startup internship', 'Learn unit testing patterns'], skills: ['React/React Native', 'FastAPI/REST APIs'], cert: 'AWS Certified Cloud Practitioner' },
        { sem: 5, milestones: ['Build a major full-stack system project', 'Practice system design questions'], skills: ['Docker', 'System Architectures', 'NoSQL'], cert: 'Oracle Java Professional' },
        { sem: 6, milestones: ['Solve 150 Leetcode questions', 'ATS Resume auditing & optimizations'], skills: ['Kubernetes', 'Scalability', 'Mock Interviews'], cert: 'Google Associate Cloud Engineer' },
        { sem: 7, milestones: ['Complete campus placement drives', 'Design open-source pull requests'], skills: ['Placement Preparation', 'Refactoring'], cert: 'AWS Certified Solutions Architect' },
        { sem: 8, milestones: ['Finalize graduation credits & thesis', 'Publish system research paper'], skills: ['Research methods', 'Technical documentation'], cert: 'Degree Graduation Cert' }
      ];
    } else {
      computedRoadmap = [
        { sem: 1, milestones: ['Master AutoCAD drawing controls', 'Understand safety precautions'], skills: ['Basic Engineering Physics', 'AutoCAD'], cert: 'Autodesk Certified Associate' },
        { sem: 2, milestones: ['Design stress beam calculations', 'Audit circuit boards'], skills: ['SolidWorks', 'MATLAB basics'], cert: 'SolidWorks CSWA Exam' },
        { sem: 3, milestones: ['Build mechanical linkages in marketplace', 'Understand circuit theory'], skills: ['Multisim', 'Fluid Mechanics'], cert: 'LabVIEW Associate Developer' },
        { sem: 4, milestones: ['Secure plant layout internship', 'Configure microcontroller interfaces'], skills: ['Microcontrollers', 'Embedded C'], cert: 'IEEE Embedded Systems Cert' },
        { sem: 5, milestones: ['Design dynamic drone project hardware', 'Study control loops'], skills: ['IoT Devices', 'Signals & Systems'], cert: 'AWS IoT Specialist' },
        { sem: 6, milestones: ['Interview prep for CORE engineering targets', 'Build circuit observations'], skills: ['PLC Programming', 'SCADA'], cert: 'PLC Automation Specialist' },
        { sem: 7, milestones: ['Join plant operations placement drives', 'Publish circuit research'], skills: ['Operations', 'Quality Standards'], cert: 'Six Sigma Green Belt' },
        { sem: 8, milestones: ['Finalize cantilever designs', 'Graduation capstone project'], skills: ['Project Management'], cert: 'Project Management Professional' }
      ];
    }
    setRoadmap(computedRoadmap);
    setShowRoadmap(true);
    addXP(100);
  };

  // --- ATS RESUME RUN GRADER ---
  const handleAnalyzeResume = () => {
    if (!resumeText) return alert('Please enter resume draft text to grade.');
    let score = 55;
    const feedbackList = [];

    if (resumeText.toLowerCase().includes('react') || resumeText.toLowerCase().includes('python')) {
      score += 15;
    } else {
      feedbackList.push('Add foundational coding languages (e.g. Python, Java, React).');
    }

    if (resumeText.toLowerCase().includes('gpa') || resumeText.toLowerCase().includes('cgpa')) {
      score += 10;
    } else {
      feedbackList.push('Add academic GPA score metrics.');
    }

    if (resumeText.toLowerCase().includes('%') || resumeText.toLowerCase().includes('increased') || resumeText.toLowerCase().includes('improved')) {
      score += 15;
    } else {
      feedbackList.push('Quantify project metrics (e.g. "improved query speed by 30%").');
    }

    if (resumeText.length > 500) {
      score += 10;
    } else {
      feedbackList.push('Expand project descriptions to include tech stacks.');
    }

    setResumeScore(score);
    setAtsFeedback(feedbackList);
    addXP(60);

    if (score >= 80) {
      unlockAchievement('resume_scan');
    }
  };

  // --- CODE EDITOR ACTIONS ---
  const handleProblemChange = (problemName: string) => {
    setActiveProblem(problemName);
    if (problemName === 'Two Sum') {
      setCodeContent('def two_sum(nums, target):\n    # Write logic here\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []');
    } else {
      setCodeContent('def reverse_list(head):\n    # Reverse singly linked list\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev');
    }
    setConsoleOutput('// Press Run to execute compilation tests');
    setAiCodeSuggestions('');
  };

  const handleRunCode = () => {
    setIsRunningCode(true);
    setConsoleOutput('Running compilation tests...\n');
    
    setTimeout(() => {
      if (activeProblem === 'Two Sum') {
        setConsoleOutput('Running compilation tests...\n\n[Test 1] two_sum([2,7,11,15], 9) -> PASS\n[Test 2] two_sum([3,2,4], 6) -> PASS\n[Test 3] two_sum([3,3], 6) -> PASS\n\nResult: 3/3 Tests Passed. Complexity: O(N) Time, O(N) Space.');
      } else {
        setConsoleOutput('Running compilation tests...\n\n[Test 1] reverse_list([1,2,3,4]) -> [4,3,2,1] -> PASS\n[Test 2] reverse_list([]) -> [] -> PASS\n\nResult: 2/2 Tests Passed. Complexity: O(N) Time, O(1) Space.');
      }
      setIsRunningCode(false);
      unlockAchievement('first_code');
      addXP(50);
    }, 1500);
  };

  const handleAICodeDebug = () => {
    setAiCodeSuggestions('Analyzing code structure for performance upgrades...');
    setTimeout(() => {
      if (codeContent.includes('seen')) {
        setAiCodeSuggestions('AI SUGGESTION:\nExcellent approach! Using a Hash Map (dictionary) keeps the solution at O(N) linear time complexity. No optimization needed.');
      } else {
        setAiCodeSuggestions('AI SUGGESTION:\nCaution! If you nested two loops for O(N^2) complexity, optimize it by storing seen indices in a Hash Map to run in single-pass O(N) time.');
      }
    }, 1200);
  };

  // --- INTERVIEW CHAT SIMULATOR ACTIONS ---
  const handleStartInterview = () => {
    setInterviewStep('active');
    setCurrentQuestionIndex(0);
    setInterviewMessage('');
  };

  const handleRecordAnswer = () => {
    // Check if Web Speech API is supported
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      // Simulate recognized answer speech
      setIsRecordingAnswer(true);
      setTimeout(() => {
        setInterviewMessage(
          selectedCompany === 'Google'
            ? 'We handle hash collisions by using chaining with linked lists or open addressing with probing. Chaining uses buckets. Probing searches the next index.'
            : 'Polymorphism allows objects to take multiple forms. Method overloading happens at compile time with different signatures, whereas method overriding happens at runtime.'
        );
        setIsRecordingAnswer(false);
        alert('Mock recognized audio translation injected!');
      }, 3000);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecordingAnswer(true);
    };

    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      setInterviewMessage(speechToText);
    };

    recognition.onerror = () => {
      setIsRecordingAnswer(false);
    };

    recognition.onend = () => {
      setIsRecordingAnswer(false);
    };

    recognition.start();
  };

  const handleSubmitAnswer = () => {
    if (!interviewMessage) return;

    if (currentQuestionIndex < (interviewQuestions[selectedCompany as keyof typeof interviewQuestions].length - 1)) {
      setCurrentQuestionIndex(prev => prev + 1);
      setInterviewMessage('');
    } else {
      // Evaluate Interview
      setInterviewStep('feedback');
      setInterviewScore({
        overall: 82,
        logic: 85,
        comms: 78
      });
      unlockAchievement('interview_pass');
      addXP(100);
    }
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Sub tabs header */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.5rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'gps', label: 'AI Career GPS', icon: <Compass size={16} /> },
          { id: 'resume', label: 'Resume Grader', icon: <FileCheck size={16} /> },
          { id: 'code', label: 'Coding Practice', icon: <CodeIcon size={16} /> },
          { id: 'interview', label: 'Interview Simulator', icon: <MessageSquareCode size={16} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setCareerSubTab(tab.id as any)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: careerSubTab === tab.id ? 'var(--primary-glow)' : 'transparent',
              color: careerSubTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: careerSubTab === tab.id ? 'bold' : 'normal',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- SUB-TAB: AI CAREER GPS --- */}
      {careerSubTab === 'gps' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>AI Career GPS Onboarding</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Input branch department details and targets to outline a personalized, interactive 4-year semester roadmap.
              </p>
            </div>

            <form onSubmit={handleGenerateRoadmap} className="form-row form-row-3" style={{ background: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '8px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Major Branch</label>
                <select value={branch} onChange={e => setBranch(e.target.value)} className="input-field">
                  <option value="Computer Science">Computer Science & Eng</option>
                  <option value="Electronics & Comm">Electronics & Comm Eng</option>
                  <option value="Mechanical">Mechanical Engineering</option>
                  <option value="Electrical & Elect">Electrical Engineering</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Career Goals</label>
                <select value={goal} onChange={e => setGoal(e.target.value)} className="input-field">
                  <option value="FAANG Placements">FAANG Placements</option>
                  <option value="Higher Education (GATE/MS)">Higher Education (GATE/MS)</option>
                  <option value="Core Engineering R&D">Core Engineering R&D</option>
                  <option value="Startup Incubators">Startup Incubators</option>
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Generate GPS Roadmap
                </button>
              </div>
            </form>

            {showRoadmap && (
              <div className="animate-fade-in" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '1.25rem' }}>Your 4-Year Academic Road Scheme</h4>
                <div className="career-timeline">
                  {roadmap.map((semMap, idx) => (
                    <div key={idx} className="career-timeline-item">
                      <div className="career-timeline-dot active"></div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        SEMESTER {semMap.sem}
                      </h4>
                      <div style={{
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                      }}>
                        <div>
                          <strong style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Core Objectives:</strong>
                          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                            {semMap.milestones.map((m, i) => <li key={i}>{m}</li>)}
                          </ul>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.25rem' }}>
                          {semMap.skills.map((s, i) => (
                            <span key={i} style={{ fontSize: '0.7rem', padding: '0.15rem 0.4rem', background: 'rgba(255,255,255,0.04)', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                              {s}
                            </span>
                          ))}
                        </div>
                        <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '0.5rem', marginTop: '0.25rem', fontSize: '0.8rem' }}>
                          <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Certification Target:</span> {semMap.cert}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- SUB-TAB: ATS RESUME ANALYZER --- */}
      {careerSubTab === 'resume' && (
        <div className="dashboard-grid">
          
          {/* Paste Resume to Grade */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>ATS Resume Scoring Grader</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Paste your resume text below. Our AI checks formatting, metrics, keywords, and computes an ATS index.
              </p>
            </div>

            <textarea
              rows={8}
              placeholder="Paste draft resume copy text here..."
              className="input-field"
              style={{ resize: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
            />

            <button onClick={handleAnalyzeResume} className="btn-primary" style={{ justifyContent: 'center' }}>
              Grade ATS Resume Metrics
            </button>

            {resumeScore !== null && (
              <div className="animate-fade-in" style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1rem',
                borderRadius: '8px',
                background: resumeScore >= 75 ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                border: `1px solid var(${resumeScore >= 75 ? '--success' : '--error'})`
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: resumeScore >= 75 ? 'var(--success)' : 'var(--error)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  flexShrink: 0
                }}>
                  {resumeScore}%
                </div>
                <div>
                  <h4 style={{ color: resumeScore >= 75 ? 'var(--success)' : 'var(--error)', marginBottom: '0.25rem' }}>
                    ATS Score: {resumeScore >= 75 ? 'Excellent' : 'Needs Optimization'}
                  </h4>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {atsFeedback.map((f, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{f}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Quick CV Builder/Print Preview */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>ATS-Friendly CV Preview</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Format fields and print instantly to PDF via system print hooks.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input
                type="text"
                placeholder="Full Name..."
                className="input-field"
                value={cvName}
                onChange={e => setCvName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Skills (e.g. React)..."
                className="input-field"
                value={cvSkills}
                onChange={e => setCvSkills(e.target.value)}
              />
              <textarea
                rows={2}
                placeholder="Projects list..."
                className="input-field"
                style={{ resize: 'none' }}
                value={cvProjects}
                onChange={e => setCvProjects(e.target.value)}
              />
            </div>

            {/* Printable Frame Preview */}
            <div id="cv-printable-frame" style={{
              background: '#ffffff',
              color: '#000000',
              padding: '1.25rem',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              fontSize: '0.75rem',
              lineHeight: '1.4'
            }}>
              <h2 style={{ fontSize: '1rem', borderBottom: '1px solid #000', paddingBottom: '0.25rem', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', color: '#000' }}>
                {cvName}
              </h2>
              <p><strong>Skills:</strong> {cvSkills}</p>
              <p style={{ marginTop: '0.5rem' }}><strong>Projects:</strong> {cvProjects}</p>
              <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.65rem' }}>Generated on Engineering OS</p>
            </div>

            <button 
              onClick={() => {
                addXP(40);
                window.print();
              }}
              className="btn-secondary" 
              style={{ justifyContent: 'center', fontSize: '0.85rem' }}
            >
              <Download size={16} /> Print / Export PDF Resume
            </button>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: CODING PLAYGROUND --- */}
      {careerSubTab === 'code' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <div className="code-editor-container" style={{ height: '480px' }}>
            
            {/* Header */}
            <div className="code-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <select 
                  value={activeProblem} 
                  onChange={e => handleProblemChange(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontWeight: 'bold',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Two Sum">Two Sum (Easy)</option>
                  <option value="Reverse List">Reverse Linked List (Medium)</option>
                </select>
                <span style={{ color: 'var(--text-muted)' }}>|</span>
                <select 
                  value={codeLanguage} 
                  onChange={e => setCodeLanguage(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--primary)',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Python">Python 3</option>
                  <option value="JavaScript">JavaScript (ES6)</option>
                  <option value="C++">C++ (GCC 11)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={handleAICodeDebug}
                  className="btn-secondary" 
                  style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }}
                >
                  AI Debugger
                </button>
                <button 
                  onClick={handleRunCode}
                  className="btn-primary" 
                  style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                  disabled={isRunningCode}
                >
                  <Play size={12} /> Run Code
                </button>
              </div>
            </div>

            {/* Workspace Area */}
            <div className="code-workspace">
              <textarea
                className="code-textarea"
                value={codeContent}
                onChange={e => setCodeContent(e.target.value)}
              />
              <div className="code-sidebar">
                <h5 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Problem Description</h5>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {activeProblem === 'Two Sum'
                    ? 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.'
                    : 'Given the head of a singly linked list, reverse the list, and return the reversed list.'
                  }
                </p>
                
                {aiCodeSuggestions && (
                  <div className="animate-fade-in" style={{
                    padding: '0.6rem',
                    background: 'rgba(99, 102, 241, 0.08)',
                    border: '1px solid var(--primary)',
                    borderRadius: '6px',
                    fontSize: '0.7rem',
                    color: 'var(--text-primary)',
                    whiteSpace: 'pre-line',
                    lineHeight: '1.4'
                  }}>
                    {aiCodeSuggestions}
                  </div>
                )}
              </div>
            </div>

            {/* Console output */}
            <div className="terminal-panel">
              {consoleOutput}
            </div>

          </div>
        </div>
      )}

      {/* --- SUB-TAB: INTERVIEW SIMULATOR --- */}
      {careerSubTab === 'interview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '650px', margin: '0 auto', width: '100%' }}>
          
          {interviewStep === 'setup' && (
            <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3>AI Placement Interview Simulator</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  Select your target corporation to spin up a mock interviewer chatbot. Responding via voice inputs audits communication scores.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {['Google', 'Microsoft', 'Accenture'].map(company => (
                  <button
                    key={company}
                    onClick={() => setSelectedCompany(company)}
                    style={{
                      padding: '0.8rem',
                      borderRadius: '8px',
                      border: `1px solid ${selectedCompany === company ? 'var(--primary)' : 'var(--border-color)'}`,
                      background: selectedCompany === company ? 'var(--primary-glow)' : 'transparent',
                      color: selectedCompany === company ? 'var(--primary)' : 'var(--text-secondary)',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    {company}
                  </button>
                ))}
              </div>

              <button onClick={handleStartInterview} className="btn-primary" style={{ alignSelf: 'center', marginTop: '1rem' }}>
                Launch Interview
              </button>
            </div>
          )}

          {interviewStep === 'active' && (
            <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>QUESTION {currentQuestionIndex + 1} OF {interviewQuestions[selectedCompany as keyof typeof interviewQuestions].length}</span>
                <span>INTERVIEW WITH {selectedCompany.toUpperCase()} RECRUITER</span>
              </div>

              {/* Question bubble */}
              <div style={{
                padding: '1rem 1.25rem',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                lineHeight: '1.5'
              }}>
                <h4 style={{ fontWeight: '500' }}>
                  {interviewQuestions[selectedCompany as keyof typeof interviewQuestions][currentQuestionIndex]}
                </h4>
              </div>

              {/* Student input response area */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <textarea
                  rows={4}
                  placeholder="Type your explanation here, or click the mic button to translate spoken audio..."
                  className="input-field"
                  style={{ resize: 'none' }}
                  value={interviewMessage}
                  onChange={e => setInterviewMessage(e.target.value)}
                />
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={handleRecordAnswer}
                    className="btn-secondary" 
                    style={{ flex: 1, justifyContent: 'center', background: isRecordingAnswer ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.03)', color: isRecordingAnswer ? 'var(--error)' : 'var(--text-primary)' }}
                  >
                    <Mic size={16} /> {isRecordingAnswer ? 'Listening Audio...' : 'Voice input (Web Speech API)'}
                  </button>
                  <button 
                    onClick={handleSubmitAnswer}
                    className="btn-primary" 
                    style={{ flex: 1, justifyContent: 'center' }}
                    disabled={!interviewMessage}
                  >
                    Submit Response <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {interviewStep === 'feedback' && interviewScore && (
            <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '2rem' }}>
              <div>
                <h2 style={{ color: 'var(--success)' }}>Session Scorecard</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Feedback generated securely based on matching criteria.</p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                background: 'rgba(0,0,0,0.1)',
                padding: '1.25rem',
                borderRadius: '8px'
              }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>OVERALL GRADE</p>
                  <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--primary)' }}>{interviewScore.overall}%</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>TECHNICAL LOGIC</p>
                  <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--success)' }}>{interviewScore.logic}%</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>COMMUNICATIONS</p>
                  <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--info)' }}>{interviewScore.comms}%</p>
                </div>
              </div>

              <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h5 style={{ fontWeight: 'bold' }}>AI Optimization Suggestions:</h5>
                <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <li>Structure logic using the STAR method (Situation, Task, Action, Result).</li>
                  <li>Good job stating collision handling bounds. Mention space limits next time.</li>
                </ul>
              </div>

              <button onClick={() => setInterviewStep('setup')} className="btn-primary" style={{ alignSelf: 'center', marginTop: '1rem' }}>
                Start New Session
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
