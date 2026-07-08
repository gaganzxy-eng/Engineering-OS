import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, Trash2, ArrowRight, FileText, CheckCircle
} from 'lucide-react';

interface KanbanTask {
  id: string;
  title: string;
  lane: 'todo' | 'progress' | 'done';
  assignee: string;
}

export const ProjectsView: React.FC = () => {
  const { addXP } = useApp();
  const [projectSubTab, setProjectSubTab] = useState<'marketplace' | 'kanban' | 'advisor'>('marketplace');

  // --- HARDWARE ESTIMATOR STATE ---
  const [hardwareItems, setHardwareItems] = useState<Array<{ id: string, name: string, price: number }>>([
    { id: 'h1', name: 'Arduino Uno R3 Board', price: 650 },
    { id: 'h2', name: 'HC-05 Bluetooth Module', price: 280 }
  ]);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  // --- KANBAN BOARD STATE ---
  const [kanbanTasks, setKanbanTasks] = useState<KanbanTask[]>([
    { id: 't1', title: 'Connect circuit components to ESP32', lane: 'progress', assignee: 'Pranav' },
    { id: 't2', title: 'Configure Firebase Auth hooks', lane: 'todo', assignee: 'Neha' },
    { id: 't3', title: 'Draft system design block diagram', lane: 'done', assignee: 'Pranav' },
    { id: 't4', title: 'Calibrate pressure sensor thresholds', lane: 'todo', assignee: 'Varun' }
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');

  // --- README ADVISOR STATE ---
  const [advisorTitle, setAdvisorTitle] = useState('Smart Plant Watering System');
  const [advisorDesc, setAdvisorDesc] = useState('IoT-based automation which checks soil moisture level and turns on water pump accordingly.');
  const [advisorTech, setAdvisorTech] = useState('ESP32, Arduino IDE, C++, Capacitive Moisture Sensor');
  const [generatedReadme, setGeneratedReadme] = useState('');
  const [isGeneratingReadme, setIsGeneratingReadme] = useState(false);

  const handleAddHardwareItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) return;
    setHardwareItems(prev => [
      ...prev,
      { id: Date.now().toString(), name: newItemName, price: Number(newItemPrice) }
    ]);
    setNewItemName('');
    setNewItemPrice('');
    addXP(20);
  };

  const handleDeleteHardwareItem = (id: string) => {
    setHardwareItems(prev => prev.filter(item => item.id !== id));
  };

  const handleMoveKanban = (taskId: string, targetLane: 'todo' | 'progress' | 'done') => {
    setKanbanTasks(prev => 
      prev.map(task => {
        if (task.id === taskId) {
          if (targetLane === 'done' && task.lane !== 'done') addXP(30);
          return { ...task, lane: targetLane };
        }
        return task;
      })
    );
  };

  const handleCreateKanbanTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    setKanbanTasks(prev => [
      ...prev,
      { id: Date.now().toString(), title: newTaskTitle, lane: 'todo', assignee: newTaskAssignee || 'Unassigned' }
    ]);
    setNewTaskTitle('');
    setNewTaskAssignee('');
    addXP(15);
  };

  const handleGenerateReadme = () => {
    setIsGeneratingReadme(true);
    setTimeout(() => {
      const readme = `# ${advisorTitle}

## Project Overview
${advisorDesc}

## Technology Stack
- **Languages / Frameworks**: ${advisorTech}
- **Hardware Controller**: ESP32 / Arduino Microcontroller
- **Cloud Database**: Cloud sync enabled

## Setup and Installation
1. Clone this repository:
   \`\`\`bash
   git clone https://github.com/engineering-student/${advisorTitle.toLowerCase().replace(/ /g, '-')}.git
   \`\`\`
2. Open the source code inside Arduino IDE / VSCode.
3. Configure the ESP32 pin maps in \`config.h\`.
4. Upload binaries to your hardware board.

## Circuit Connections
- Sensor VCC -> +3.3V power rails
- Sensor Output Pin -> Analog GPIO Pin 34
- Relay Switch Module -> Digital GPIO Pin 25

## License
MIT License. Created on Engineering OS.`;
      
      setGeneratedReadme(readme);
      setIsGeneratingReadme(false);
      addXP(50);
    }, 1500);
  };

  const calculateBudgetTotal = () => {
    return hardwareItems.reduce((acc, item) => acc + item.price, 0);
  };

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Tab Navigation header */}
      <div style={{
        display: 'flex',
        gap: '0.4rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.5rem',
        overflowX: 'auto'
      }}>
        {[
          { id: 'marketplace', label: 'Teammates & Projects', icon: <Search size={16} /> },
          { id: 'kanban', label: 'Team Kanban Board', icon: <CheckCircle size={16} /> },
          { id: 'advisor', label: 'AI README Advisor', icon: <FileText size={16} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setProjectSubTab(tab.id as any)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.6rem 1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              background: projectSubTab === tab.id ? 'var(--primary-glow)' : 'transparent',
              color: projectSubTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: projectSubTab === tab.id ? 'bold' : 'normal',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- SUB-TAB: TEAMMATE & PROJECT EXPLORER --- */}
      {projectSubTab === 'marketplace' && (
        <div className="dashboard-grid">
          
          {/* Projects and Collab Requests */}
          <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>Collaboration Workspace & Projects</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Find teammates, check source code repos, or contact advisors for your final year projects.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { title: 'Self-Balancing Delivery Robot', author: 'Neha Gupta (ECE)', desc: 'Building a two-wheeled robot that uses IMU filtering for balance. Looking for an embedded C++ coder.', members: 2, limit: 3, github: 'https://github.com/example/robot' },
                { title: 'AI-ECG Cardiac Analyzer', author: 'Rohan Deshmukh (CSE)', desc: 'Developing a tiny CNN model running on Edge-AI to flag irregular heart beats. Need a PCB design expert.', members: 1, limit: 4, github: 'https://github.com/example/ai-ecg' },
                { title: 'Smart Solar Grid Synchronizer', author: 'Vikram Sen (EEE)', desc: 'Synchronizes microgrid voltages automatically to prevent line phase crashes. Need electrical analysis solver.', members: 3, limit: 3, github: '' }
              ].map((proj, idx) => (
                <div key={idx} style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold' }}>{proj.title}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>Created by {proj.author}</span>
                    </div>
                    <span style={{
                      fontSize: '0.7rem',
                      padding: '0.2rem 0.5rem',
                      background: proj.members === proj.limit ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                      color: proj.members === proj.limit ? 'var(--error)' : 'var(--success)',
                      borderRadius: '4px',
                      fontWeight: '600'
                    }}>
                      {proj.members === proj.limit ? 'TEAM FULL' : `${proj.members}/${proj.limit} Recruits`}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                    {proj.desc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {proj.github ? (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: 'var(--info)', textDecoration: 'none', fontFamily: 'var(--font-mono)' }}>
                        github.com/repo
                      </a>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No GitHub linked</span>
                    )}
                    {proj.members < proj.limit && (
                      <button 
                        onClick={() => alert('Application submitted to the project leader!')}
                        className="btn-secondary" 
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                      >
                        Request to Join
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hardware Budget Estimator */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>Hardware Budget Estimator</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Estimate hardware component expenditures for funding approvals.
              </p>
            </div>

            <form onSubmit={handleAddHardwareItem} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <input
                type="text"
                placeholder="e.g. Servo Motor MG996R"
                className="input-field"
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <input
                  type="number"
                  placeholder="Price (₹)..."
                  className="input-field"
                  value={newItemPrice}
                  onChange={e => setNewItemPrice(e.target.value)}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.6rem' }}>
                  Add
                </button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '160px', overflowY: 'auto' }}>
              {hardwareItems.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.75rem',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }}>
                  <span>{item.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: '500' }}>₹{item.price}</span>
                    <button 
                      onClick={() => handleDeleteHardwareItem(item.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Estimated Budget</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>₹{calculateBudgetTotal()}</span>
            </div>
          </div>
        </div>
      )}

      {/* --- SUB-TAB: KANBAN BOARD --- */}
      {projectSubTab === 'kanban' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3>Task Kanban Board</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Structure project schedules and coordinate assignments.
            </p>
          </div>

          <form onSubmit={handleCreateKanbanTask} style={{
            display: 'flex',
            gap: '0.5rem',
            background: 'rgba(0,0,0,0.1)',
            padding: '0.75rem',
            borderRadius: '8px'
          }}>
            <input
              type="text"
              placeholder="Add task details (e.g. Test voltage outputs)..."
              className="input-field"
              style={{ flex: 2 }}
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Assignee (e.g. Pranav)..."
              className="input-field"
              style={{ flex: 1 }}
              value={newTaskAssignee}
              onChange={e => setNewTaskAssignee(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Create
            </button>
          </form>

          {/* Kanban Lanes */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1rem'
          }} className="dashboard-grid">
            
            {/* Lane: TODO */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '10px', minHeight: '260px' }}>
              <h4 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                TODO ({kanbanTasks.filter(t => t.lane === 'todo').length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {kanbanTasks.filter(t => t.lane === 'todo').map(task => (
                  <div key={task.id} style={{
                    padding: '0.8rem',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    <h5 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{task.title}</h5>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                        {task.assignee}
                      </span>
                      <button 
                        onClick={() => handleMoveKanban(task.id, 'progress')}
                        style={{ border: 'none', background: 'transparent', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.75rem' }}
                      >
                        Start <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lane: PROGRESS */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '10px', minHeight: '260px' }}>
              <h4 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--info)', paddingBottom: '0.5rem', color: 'var(--info)' }}>
                IN PROGRESS ({kanbanTasks.filter(t => t.lane === 'progress').length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {kanbanTasks.filter(t => t.lane === 'progress').map(task => (
                  <div key={task.id} style={{
                    padding: '0.8rem',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    <h5 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{task.title}</h5>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                        {task.assignee}
                      </span>
                      <button 
                        onClick={() => handleMoveKanban(task.id, 'done')}
                        style={{ border: 'none', background: 'transparent', color: 'var(--success)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.75rem' }}
                      >
                        Complete <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lane: DONE */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '10px', minHeight: '260px' }}>
              <h4 style={{ marginBottom: '1rem', borderBottom: '2px solid var(--success)', paddingBottom: '0.5rem', color: 'var(--success)' }}>
                DONE ({kanbanTasks.filter(t => t.lane === 'done').length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {kanbanTasks.filter(t => t.lane === 'done').map(task => (
                  <div key={task.id} style={{
                    padding: '0.8rem',
                    background: 'var(--bg-secondary)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    borderRadius: '8px',
                    opacity: 0.8
                  }}>
                    <h5 style={{ fontWeight: '500', marginBottom: '0.5rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>{task.title}</h5>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'rgba(16, 185, 129, 0.08)', color: 'var(--success)', borderRadius: '4px' }}>
                        {task.assignee}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        Locked ✓
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- SUB-TAB: AI README ADVISOR --- */}
      {projectSubTab === 'advisor' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3>AI Project Advisor & README Builder</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Tell us about your prototype architecture, and the AI advisor will generate a standard formatted Markdown README document detailing components and connections.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Project Name / Title</label>
                <input
                  type="text"
                  className="input-field"
                  value={advisorTitle}
                  onChange={e => setAdvisorTitle(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Description & Target Objective</label>
                <textarea
                  rows={3}
                  className="input-field"
                  style={{ resize: 'none' }}
                  value={advisorDesc}
                  onChange={e => setAdvisorDesc(e.target.value)}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Hardware Components & Tools (Comma separated)</label>
                <input
                  type="text"
                  className="input-field"
                  value={advisorTech}
                  onChange={e => setAdvisorTech(e.target.value)}
                />
              </div>
            </div>

            <button onClick={handleGenerateReadme} className="btn-primary" style={{ justifyContent: 'center' }} disabled={isGeneratingReadme}>
              {isGeneratingReadme ? 'Structuring Document...' : 'Generate README.md'}
            </button>

            {generatedReadme && (
              <div className="animate-fade-in" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4>Generated Output Document</h4>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(generatedReadme);
                      alert('Copied to clipboard!');
                    }}
                    className="btn-secondary" 
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                  >
                    Copy Markdown
                  </button>
                </div>
                <pre style={{
                  background: 'rgba(0,0,0,0.3)',
                  padding: '1.25rem',
                  borderRadius: '8px',
                  color: '#22c55e',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  overflowX: 'auto',
                  border: '1px solid var(--border-color)',
                  maxHeight: '300px'
                }}>
                  {generatedReadme}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
