import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, BarChart2, Plus } from 'lucide-react';
import * as THREE from 'three';

export const LabAssistantView: React.FC = () => {
  const { addXP, unlockAchievement } = useApp();
  const [labType, setLabType] = useState<'electrical' | 'mechanical'>('electrical');
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'simulation' | 'calculations' | 'viva'>('simulation');

  // --- ELECTRICAL SIMULATOR STATES ---
  const [voltage, setVoltage] = useState(9); // Volts
  const [resistance, setResistance] = useState(220); // Ohms
  const [switchOn, setSwitchOn] = useState(false);
  const electricalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const electronOffset = useRef(0);

  // --- 3D MECHANICAL GEAR SIMULATOR STATES ---
  const [driverTeeth, setDriverTeeth] = useState(12);
  const [drivenTeeth, setDrivenTeeth] = useState(24);
  const [motorRpm, setMotorRpm] = useState(60);
  const threeCanvasRef = useRef<HTMLDivElement | null>(null);

  // --- CALCULATIONS STATE ---
  const [observationData, setObservationData] = useState<Array<{ run: number, v: number, r: number, i: number }>>([
    { run: 1, v: 3, r: 220, i: 13.6 },
    { run: 2, v: 6, r: 220, i: 27.2 }
  ]);

  // --- VIVA CARD STATE ---
  const [currentVivaIndex, setCurrentVivaIndex] = useState(0);
  const [showVivaAnswer, setShowVivaAnswer] = useState(false);
  const [vivaScore, setVivaScore] = useState(0);
  const [vivaCompleted, setVivaCompleted] = useState(false);

  const vivaCards = [
    { q: 'What is Ohm\'s Law and its mathematical formula?', a: 'Ohm\'s Law states that current is directly proportional to voltage and inversely proportional to resistance. Formula: V = I * R (or I = V / R).' },
    { q: 'Why does an LED require a series resistor in a circuit?', a: 'LEDs have low internal resistance. Without a limiting resistor, excessive current flows, which burns out the diode. The resistor drops surplus voltage.' },
    { q: 'What is Gear Ratio and how does it relate to relative angular velocities?', a: 'Gear Ratio (Gr) is the ratio of teeth of driven gear to driver gear: Gr = N2 / N1. The angular velocity is inversely proportional: w2 = w1 / Gr.' },
    { q: 'How does mechanical advantage scale torque in gear trains?', a: 'In reduction gears (driven gear is larger), speed decreases but output torque is multiplied by the gear ratio, yielding a mechanical power advantage.' }
  ];

  const current = switchOn ? (voltage / resistance) * 1000 : 0; // mA

  // --- 2D ELECTRICAL CANVAS RENDERER ---
  useEffect(() => {
    if (labType !== 'electrical') return;
    const canvas = electricalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 20) {
        ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
      }

      const wireX = 60, wireY = 50, wireW = 280, wireH = 150;
      ctx.strokeStyle = '#4b5563';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.rect(wireX, wireY, wireW, wireH);
      ctx.stroke();

      if (switchOn && current > 0) {
        electronOffset.current += (current / 50);
        if (electronOffset.current > 40) electronOffset.current = 0;

        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 6;
        
        const perimeter = 2 * (wireW + wireH);
        const numElectrons = 16;
        for (let idx = 0; idx < numElectrons; idx++) {
          const dist = ((idx * (perimeter / numElectrons)) + electronOffset.current) % perimeter;
          
          let x = 0, y = 0;
          if (dist < wireW) {
            x = wireX + dist; y = wireY;
          } else if (dist < wireW + wireH) {
            x = wireX + wireW; y = wireY + (dist - wireW);
          } else if (dist < 2 * wireW + wireH) {
            x = wireX + wireW - (dist - wireW - wireH); y = wireY + wireH;
          } else {
            x = wireX; y = wireY + wireH - (dist - 2 * wireW - wireH);
          }
          
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, 2 * Math.PI);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      const batX = wireX + wireW / 2;
      const batY = wireY + wireH;
      ctx.fillStyle = 'var(--bg-secondary)';
      ctx.fillRect(batX - 25, batY - 15, 50, 30);
      ctx.strokeStyle = 'var(--primary)';
      ctx.lineWidth = 2;
      ctx.strokeRect(batX - 25, batY - 15, 50, 30);
      ctx.fillStyle = 'var(--text-primary)';
      ctx.font = 'bold 10px var(--font-sans)';
      ctx.textAlign = 'center';
      ctx.fillText(`+ ${voltage}V -`, batX, batY + 4);

      const resX = wireX + wireW / 2;
      const resY = wireY;
      ctx.fillStyle = 'var(--bg-secondary)';
      ctx.fillRect(resX - 30, resY - 10, 60, 20);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(resX - 30, resY);
      ctx.lineTo(resX - 20, resY - 8);
      ctx.lineTo(resX - 10, resY + 8);
      ctx.lineTo(resX, resY - 8);
      ctx.lineTo(resX + 10, resY + 8);
      ctx.lineTo(resX + 20, resY - 8);
      ctx.lineTo(resX + 30, resY);
      ctx.stroke();
      ctx.fillStyle = 'var(--text-primary)';
      ctx.fillText(`${resistance} Ω`, resX, resY - 14);

      const swX = wireX;
      const swY = wireY + wireH / 2;
      ctx.fillStyle = 'var(--bg-secondary)';
      ctx.fillRect(swX - 15, swY - 20, 30, 40);
      ctx.strokeStyle = 'var(--text-secondary)';
      ctx.beginPath();
      ctx.arc(swX, swY - 12, 3, 0, 2 * Math.PI);
      ctx.arc(swX, swY + 12, 3, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.strokeStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(swX, swY + 10);
      if (switchOn) {
        ctx.lineTo(swX, swY - 10);
        ctx.strokeStyle = 'var(--success)';
      } else {
        ctx.lineTo(swX - 14, swY - 8);
      }
      ctx.stroke();
      ctx.fillStyle = 'var(--text-primary)';
      ctx.fillText(switchOn ? 'CLOSED' : 'OPEN', swX - 25, swY + 28);

      const ledX = wireX + wireW;
      const ledY = wireY + wireH / 2;
      
      if (switchOn && current > 0) {
        const glowRadius = Math.min(25, 10 + current / 8);
        const ledGlow = ctx.createRadialGradient(ledX, ledY, 2, ledX, ledY, glowRadius);
        ledGlow.addColorStop(0, 'rgba(16, 185, 129, 0.6)');
        ledGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = ledGlow;
        ctx.beginPath(); ctx.arc(ledX, ledY, glowRadius, 0, 2 * Math.PI); ctx.fill();
      }

      ctx.fillStyle = switchOn ? 'var(--success)' : '#4b5563';
      ctx.strokeStyle = 'var(--text-primary)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ledX - 10, ledY - 10);
      ctx.lineTo(ledX + 10, ledY);
      ctx.lineTo(ledX - 10, ledY + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(ledX + 10, ledY - 10);
      ctx.lineTo(ledX + 10, ledY + 10);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [labType, voltage, resistance, switchOn, current]);

  // --- THREE.JS 3D MECHANICAL GEAR SIMULATOR ---
  useEffect(() => {
    if (labType !== 'mechanical') return;
    const container = threeCanvasRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = 280;

    // Set up WebGL Scene, Camera & Renderer
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 3.5, 9);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Light sources
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(0xffffff, 0.95);
    mainLight.position.set(6, 12, 8);
    scene.add(mainLight);

    const violetGlow = new THREE.DirectionalLight(0x6366f1, 0.6);
    violetGlow.position.set(-6, -6, -6);
    scene.add(violetGlow);

    // Target group for rotating meshes
    const gearsGroup = new THREE.Group();
    scene.add(gearsGroup);

    // Builder function for gear cylinder and teeth meshes
    const buildGearMesh = (teethCount: number, color: number, radius: number) => {
      const gearGroup = new THREE.Group();
      
      // Central metal disc
      const coreGeom = new THREE.CylinderGeometry(radius, radius, 0.5, 32);
      const coreMat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.18,
        metalness: 0.85
      });
      const coreMesh = new THREE.Mesh(coreGeom, coreMat);
      coreMesh.rotation.x = Math.PI / 2;
      gearGroup.add(coreMesh);

      // Distribute gear teeth on edge boundary
      const toothGeom = new THREE.BoxGeometry(0.12, 0.22, 0.54);
      const toothMat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.25,
        metalness: 0.75
      });

      for (let i = 0; i < teethCount; i++) {
        const theta = (i / teethCount) * Math.PI * 2;
        const tooth = new THREE.Mesh(toothGeom, toothMat);
        tooth.position.x = Math.cos(theta) * radius;
        tooth.position.y = Math.sin(theta) * radius;
        tooth.position.z = 0;
        tooth.rotation.z = theta;
        gearGroup.add(tooth);
      }

      // Add center spindle/axle
      const axleGeom = new THREE.CylinderGeometry(0.14, 0.14, 1.1, 16);
      const axleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92 });
      const axleMesh = new THREE.Mesh(axleGeom, axleMat);
      axleMesh.rotation.x = Math.PI / 2;
      gearGroup.add(axleMesh);

      return gearGroup;
    };

    // teeth counts determine the mesh scale sizes
    const r1 = driverTeeth * 0.07;
    const r2 = drivenTeeth * 0.07;

    const gear1 = buildGearMesh(driverTeeth, 0x6366f1, r1); // Indigo
    const gear2 = buildGearMesh(drivenTeeth, 0xf59e0b, r2); // Amber

    const centerDist = r1 + r2;
    gear1.position.x = -centerDist / 2;
    gear2.position.x = centerDist / 2;

    gearsGroup.add(gear1);
    gearsGroup.add(gear2);

    // Drag-to-rotate interaction handlers
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;

      gearsGroup.rotation.y += dx * 0.009;
      gearsGroup.rotation.x += dy * 0.009;

      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => { isDragging = false; };

    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Rendering animation loop
    let requestFrameId: number;
    let rad1 = 0;
    let rad2 = 0;

    const tick = () => {
      requestFrameId = requestAnimationFrame(tick);

      // RPM conversion to step increment
      const step = (motorRpm / 60) * (2 * Math.PI) * (1 / 60);
      rad1 += step;
      rad2 -= step * (driverTeeth / drivenTeeth);

      gear1.rotation.z = rad1;
      gear2.rotation.z = rad2;

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(requestFrameId);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [labType, driverTeeth, drivenTeeth, motorRpm]);

  // Record observations
  const handleAddToObservation = () => {
    const nextRun = observationData.length + 1;
    setObservationData(prev => [
      ...prev,
      { run: nextRun, v: voltage, r: resistance, i: Number(current.toFixed(1)) }
    ]);
    addXP(30);
    unlockAchievement('lab_master');
  };

  const handleVivaAnswer = (correct: boolean) => {
    if (correct) {
      setVivaScore(prev => prev + 1);
      addXP(40);
    }
    setShowVivaAnswer(false);
    
    if (currentVivaIndex < vivaCards.length - 1) {
      setCurrentVivaIndex(prev => prev + 1);
    } else {
      setVivaCompleted(true);
    }
  };

  const resetViva = () => {
    setCurrentVivaIndex(0);
    setVivaScore(0);
    setVivaCompleted(false);
    setShowVivaAnswer(false);
  };

  // Mechanics derived calculations
  const gearRatio = drivenTeeth / driverTeeth;
  const outputRpm = motorRpm / gearRatio;

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Module selection */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.02)',
        padding: '1rem',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        flexWrap: 'wrap',
        gap: '1rem'
      }} className="glass">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Cpu size={24} style={{ color: 'var(--primary)' }} />
          <div>
            <h3>3D Interactive AR Labs</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Curriculum: Sem 6 Engineering Physics & Machine Kinematics</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            onClick={() => setLabType('electrical')}
            className={labType === 'electrical' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
          >
            Ohm\'s Law Circuit (2D)
          </button>
          <button
            onClick={() => setLabType('mechanical')}
            className={labType === 'mechanical' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
          >
            3D Gear Ratio (WebGL)
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '0.25rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '0.25rem'
      }}>
        {[
          { id: 'simulation', label: 'Interactive Canvas Simulation' },
          { id: 'calculations', label: 'Observations & Graphs' },
          { id: 'viva', label: 'Viva Mock Flashcards' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveWorkspaceTab(tab.id as any)}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '6px 6px 0 0',
              border: 'none',
              cursor: 'pointer',
              background: activeWorkspaceTab === tab.id ? 'var(--bg-secondary)' : 'transparent',
              color: activeWorkspaceTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: activeWorkspaceTab === tab.id ? 'bold' : 'normal',
              borderBottom: activeWorkspaceTab === tab.id ? '2px solid var(--primary)' : 'none'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Simulation tab panel */}
      {activeWorkspaceTab === 'simulation' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          <div className="dashboard-grid">
            
            {/* Visualizer card */}
            <div className="glass-card grid-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4>
                  {labType === 'electrical' ? 'Closed-Loop DC Circuit Simulation' : '3D Mechanical Gear Ratio Train'}
                </h4>
                {labType === 'electrical' && (
                  <button 
                    onClick={() => setSwitchOn(!switchOn)}
                    className="btn-primary"
                    style={{
                      background: switchOn ? 'var(--success)' : 'var(--error)',
                      boxShadow: 'none',
                      fontSize: '0.8rem',
                      padding: '0.3rem 0.8rem'
                    }}
                  >
                    Toggle Switch: {switchOn ? 'ON' : 'OFF'}
                  </button>
                )}
                {labType === 'mechanical' && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Drag mouse to rotate 3D view
                  </span>
                )}
              </div>

              <div className="circuit-canvas-container" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {labType === 'electrical' ? (
                  <canvas ref={electricalCanvasRef} width={400} height={300} style={{ width: '100%', height: '100%', display: 'block' }} />
                ) : (
                  /* Three.js Container */
                  <div ref={threeCanvasRef} style={{ width: '100%', height: '100%', cursor: 'grab', position: 'relative' }}></div>
                )}
              </div>
            </div>

            {/* Parameter sliders */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h4>Adjust Lab Constants</h4>
              
              {labType === 'electrical' ? (
                <>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Source Voltage (V): <strong>{voltage} V</strong>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="24"
                      className="input-field"
                      style={{ padding: 0 }}
                      value={voltage}
                      onChange={e => setVoltage(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Resistor Value (R): <strong>{resistance} Ω</strong>
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="1000"
                      step="10"
                      className="input-field"
                      style={{ padding: 0 }}
                      value={resistance}
                      onChange={e => setResistance(Number(e.target.value))}
                    />
                  </div>
                  
                  <div style={{
                    padding: '0.8rem',
                    background: 'rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    border: '1px solid var(--border-color)'
                  }}>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Calculated Current (I):</span>
                      <strong style={{ color: 'var(--success)' }}>{current.toFixed(1)} mA</strong>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>LED State:</span>
                      <strong style={{ color: switchOn ? 'var(--success)' : 'var(--error)' }}>
                        {switchOn ? `GLOWING (${(current/voltage * 10).toFixed(0)}% Intensity)` : 'OFF'}
                      </strong>
                    </p>
                  </div>
                  
                  <button onClick={handleAddToObservation} className="btn-primary" style={{ justifyContent: 'center' }}>
                    <Plus size={16} /> Record Observation Run
                  </button>
                </>
              ) : (
                /* Three.js Gear controls */
                <>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Driver Teeth Count (N1): <strong>{driverTeeth}</strong>
                    </label>
                    <select
                      value={driverTeeth}
                      onChange={e => setDriverTeeth(Number(e.target.value))}
                      className="input-field"
                    >
                      <option value="12">12 Teeth</option>
                      <option value="18">18 Teeth</option>
                      <option value="24">24 Teeth</option>
                      <option value="30">30 Teeth</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Driven Teeth Count (N2): <strong>{drivenTeeth}</strong>
                    </label>
                    <select
                      value={drivenTeeth}
                      onChange={e => setDrivenTeeth(Number(e.target.value))}
                      className="input-field"
                    >
                      <option value="12">12 Teeth</option>
                      <option value="24">24 Teeth (2:1 Ratio)</option>
                      <option value="36">36 Teeth (3:1 Ratio)</option>
                      <option value="48">48 Teeth (4:1 Ratio)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Motor Input Speed: <strong>{motorRpm} RPM</strong>
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="300"
                      step="10"
                      className="input-field"
                      style={{ padding: 0 }}
                      value={motorRpm}
                      onChange={e => setMotorRpm(Number(e.target.value))}
                    />
                  </div>

                  <div style={{
                    padding: '0.8rem',
                    background: 'rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    border: '1px solid var(--border-color)'
                  }}>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Gear Ratio:</span>
                      <strong style={{ color: 'var(--primary)' }}>{gearRatio.toFixed(2)}x</strong>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Output Speed:</span>
                      <strong style={{ color: 'var(--success)' }}>{outputRpm.toFixed(1)} RPM</strong>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Torque Multiplier:</span>
                      <strong style={{ color: '#f59e0b' }}>+{((gearRatio - 1) * 100).toFixed(0)}%</strong>
                    </p>
                  </div>

                  <button 
                    onClick={() => { addXP(30); alert('3D Gear relative rotation logs cataloged!'); }} 
                    className="btn-primary" 
                    style={{ justifyContent: 'center' }}
                  >
                    <Plus size={16} /> Record Kinematics Run
                  </button>
                </>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Observations tab */}
      {activeWorkspaceTab === 'calculations' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3>Generated Observation Records & Graphs</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Data recorded during canvas simulation loops. Integrates automatically with numerical calculators to output graph curves.
            </p>
          </div>

          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.9rem',
            textAlign: 'left'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem' }}>Observation Run</th>
                <th style={{ padding: '0.75rem' }}>Voltage (V) / RPM</th>
                <th style={{ padding: '0.75rem' }}>Resistance (Ω) / Teeth</th>
                <th style={{ padding: '0.75rem' }}>Output Value</th>
              </tr>
            </thead>
            <tbody>
              {observationData.map((run, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem', fontFamily: 'var(--font-mono)' }}>#{run.run}</td>
                  <td style={{ padding: '0.75rem' }}>{run.v} V / RPM</td>
                  <td style={{ padding: '0.75rem' }}>{run.r} Ω / Ratio</td>
                  <td style={{ padding: '0.75rem', fontWeight: '500', color: 'var(--success)' }}>{run.i} mA / Speed</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <BarChart2 size={18} style={{ color: 'var(--primary)' }} /> Relational Performance Output Graph Plot
            </h4>
            
            <div style={{
              display: 'flex',
              alignItems: 'flex-end',
              height: '180px',
              gap: '2rem',
              borderLeft: '2px solid var(--text-muted)',
              borderBottom: '2px solid var(--text-muted)',
              padding: '1rem',
              background: 'rgba(0,0,0,0.1)',
              borderRadius: '6px'
            }}>
              {observationData.map((run, idx) => {
                const heightPercentage = Math.min(100, (run.i / 110) * 100);
                return (
                  <div key={idx} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    flex: 1
                  }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 'bold', marginBottom: '0.25rem' }}>{run.i}</span>
                    <div style={{
                      width: '30px',
                      height: `${heightPercentage}px`,
                      background: 'var(--primary-gradient)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.4s ease'
                    }}></div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Run {run.run}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Viva tab */}
      {activeWorkspaceTab === 'viva' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          
          {vivaCompleted ? (
            <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ color: 'var(--success)' }}>Viva Mock Session Completed!</h2>
              <p style={{ fontSize: '1rem' }}>
                You scored <strong style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>{vivaScore} / {vivaCards.length}</strong> questions correct.
              </p>
              <button onClick={resetViva} className="btn-primary" style={{ alignSelf: 'center' }}>
                Test Again
              </button>
            </div>
          ) : (
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>QUESTION {currentVivaIndex + 1} OF {vivaCards.length}</span>
                <span>VIVA PREPARATION</span>
              </div>

              <div style={{
                background: 'rgba(0,0,0,0.15)',
                padding: '1.5rem',
                borderRadius: '10px',
                borderLeft: '4px solid var(--primary)',
                minHeight: '80px'
              }}>
                <h4 style={{ fontWeight: '500', lineHeight: '1.5' }}>{vivaCards[currentVivaIndex].q}</h4>
              </div>

              {showVivaAnswer ? (
                <div className="animate-fade-in" style={{
                  background: 'rgba(16, 185, 129, 0.05)',
                  padding: '1.5rem',
                  borderRadius: '10px',
                  borderLeft: '4px solid var(--success)',
                  lineHeight: '1.5',
                  fontSize: '0.9rem'
                }}>
                  <strong style={{ color: 'var(--success)', display: 'block', marginBottom: '0.25rem' }}>AI Suggested Answer:</strong>
                  {vivaCards[currentVivaIndex].a}
                </div>
              ) : (
                <button 
                  onClick={() => setShowVivaAnswer(true)} 
                  className="btn-secondary" 
                  style={{ padding: '1rem', justifyContent: 'center' }}
                >
                  Click to reveal AI Answer Key
                </button>
              )}

              {showVivaAnswer && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button 
                    onClick={() => handleVivaAnswer(false)} 
                    className="btn-secondary" 
                    style={{ flex: 1, color: 'var(--error)', borderColor: 'rgba(239, 68, 68, 0.25)', justifyContent: 'center' }}
                  >
                    Need Review
                  </button>
                  <button 
                    onClick={() => handleVivaAnswer(true)} 
                    className="btn-primary" 
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    I Got It! (+40 XP)
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
};
