import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, ShieldCheck } from 'lucide-react';

export const LoginView: React.FC = () => {
  const { setIsAuthenticated, addXP, setUser } = useApp();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  
  // Interface states
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  // JWT Decoder helper
  const decodeJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      return null;
    }
  };

  // Google credential success handler
  const handleCredentialResponse = (response: any) => {
    setIsAuthenticating(true);
    setAuthMessage('Verifying token signatures with Google Account APIs...');
    
    setTimeout(() => {
      const payload = decodeJwt(response.credential);
      if (payload) {
        setUser(prev => ({
          ...prev,
          name: payload.name || prev.name
        }));
        setIsAuthenticated(true);
        addXP(150);
      } else {
        alert('Authentication failed to parse profile details.');
      }
      setIsAuthenticating(false);
    }, 1200);
  };

  // Set up Google Sign-In SDK button
  useEffect(() => {
    const initializeGoogle = () => {
      if ((window as any).google) {
        (window as any).google.accounts.id.initialize({
          client_id: "671428260993-blkkqa2t2igic5jqd730mtgq42l4gi9r.apps.googleusercontent.com",
          callback: handleCredentialResponse
        });
        (window as any).google.accounts.id.renderButton(
          document.getElementById("google-signin-btn"),
          { 
            theme: "filled_blue", 
            size: "large", 
            width: 380,
            text: "signin_with",
            shape: "rectangular"
          }
        );
      }
    };

    const checkInterval = setInterval(() => {
      if ((window as any).google) {
        initializeGoogle();
        clearInterval(checkInterval);
      }
    }, 200);

    return () => clearInterval(checkInterval);
  }, []);

  // Handle email registration / login
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert('Please enter your email and password.');
    setStep('otp');
    addXP(10);
  };

  // Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '2026') {
      setIsAuthenticating(true);
      setAuthMessage('Verifying credentials via secure channel...');
      setTimeout(() => {
        setIsAuthenticated(true);
        addXP(100);
        setIsAuthenticating(false);
      }, 1500);
    } else {
      alert('Invalid OTP code. Please enter the mock code "2026" displayed on screen.');
    }
  };

  // Simulate OAuth Login
  const handleOAuthLogin = (provider: string) => {
    setIsAuthenticating(true);
    setAuthMessage(`Establishing secure connection to ${provider} OAuth...`);
    
    setTimeout(() => {
      setIsAuthenticated(true);
      addXP(100);
      setIsAuthenticating(false);
    }, 1800);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15) 0%, rgba(8, 12, 20, 1) 70%)',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 1000,
      overflow: 'hidden'
    }}>
      {/* Visual background elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'rgba(99, 102, 241, 0.08)',
        filter: 'blur(80px)',
        pointerEvents: 'none'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '15%',
        width: '250px',
        height: '250px',
        borderRadius: '50%',
        background: 'rgba(6, 182, 212, 0.08)',
        filter: 'blur(80px)',
        pointerEvents: 'none'
      }}></div>

      {isAuthenticating ? (
        <div className="glass-card animate-fade-in" style={{
          padding: '3rem',
          textAlign: 'center',
          maxWidth: '400px',
          width: '90%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{
            position: 'relative',
            width: '60px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              border: '3px solid rgba(99, 102, 241, 0.15)',
              borderTop: '3px solid var(--primary)',
              borderRadius: '50%',
              animation: 'spin-slow 1s linear infinite'
            }}></div>
            <ShieldCheck size={28} style={{ color: 'var(--primary)', animation: 'float 2s ease-in-out infinite' }} />
          </div>
          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Securing Session</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{authMessage}</p>
          </div>
        </div>
      ) : (
        <div className="glass-card animate-slide-up" style={{
          width: '90%',
          maxWidth: '440px',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              background: 'var(--primary-gradient)',
              color: '#ffffff',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px var(--primary-glow)',
              marginBottom: '1rem'
            }}>
              Ω
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '0.25rem' }}>
              Welcome to Engineering OS
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              The Ultimate Engineering Student Super App
            </p>
          </div>

          {step === 'details' ? (
            <>
              {/* Login / Register tab switcher */}
              <div style={{
                display: 'flex',
                background: 'rgba(0,0,0,0.2)',
                padding: '0.25rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)'
              }}>
                <button
                  onClick={() => setActiveTab('login')}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    fontSize: '0.85rem',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    background: activeTab === 'login' ? 'var(--primary-gradient)' : 'transparent',
                    color: activeTab === 'login' ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: activeTab === 'login' ? '600' : 'normal',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setActiveTab('signup')}
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    fontSize: '0.85rem',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    background: activeTab === 'signup' ? 'var(--primary-gradient)' : 'transparent',
                    color: activeTab === 'signup' ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: activeTab === 'signup' ? '600' : 'normal',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  Sign Up
                </button>
              </div>

              {/* Form details input */}
              <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    placeholder="Enter college student email ID..."
                    className="input-field"
                    style={{ paddingLeft: '38px' }}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    placeholder="Enter security password..."
                    className="input-field"
                    style={{ paddingLeft: '38px' }}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.25rem' }}>
                  Continue with Email & Password
                </button>
              </form>
            </>
          ) : (
            /* OTP Verification Step */
            <form onSubmit={handleVerifyOtp} className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>OTP Code Verification</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', marginBottom: '0.75rem' }}>
                  Since this is a client-side prototype, no email is sent to your inbox. Please enter the mock verification code:
                </p>
                <div style={{
                  background: 'var(--primary-glow)',
                  border: '1px dashed var(--primary)',
                  padding: '0.5rem',
                  borderRadius: '6px',
                  color: 'var(--primary)',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  marginBottom: '1rem'
                }}>
                  OTP Code: 2026
                </div>
              </div>

              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  maxLength={4}
                  placeholder="Enter 4-digit code (e.g. 2026)..."
                  className="input-field"
                  style={{ textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.5em', fontWeight: 'bold' }}
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" onClick={() => setStep('details')} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                  Go Back
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} disabled={otpCode.length !== 4}>
                  Verify OTP
                </button>
              </div>
            </form>
          )}

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
            <span>OR SECURE CONNECT WITH</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
          </div>

          {/* Real Google Button Container */}
          <div id="google-signin-btn" style={{ display: 'flex', justifyContent: 'center', width: '100%', minHeight: '40px' }}></div>

          {/* Social OAuth Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <button onClick={() => handleOAuthLogin('GitHub')} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
              <svg style={{ width: '16px', height: '16px' }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              Continue with GitHub OAuth
            </button>
            <button onClick={() => handleOAuthLogin('Apple')} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
              <svg style={{ width: '16px', height: '16px' }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94.1.08.21.12.33.12.87 0 1.82-.54 2.48-1.45z"/>
              </svg>
              Continue with Apple Connect
            </button>
          </div>

          {/* Footer disclaimer */}
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.4' }}>
            By continuing, you authorize session cloud synchronization. Secured with 256-bit encryption safeguards.
          </p>
        </div>
      )}
    </div>
  );
};
