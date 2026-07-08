import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

export type Theme = 'dark' | 'light' | 'amoled';

export interface UserProfile {
  name: string;
  college: string;
  branch: string;
  semester: number;
  cgpa: number;
  attendance: number;
  credits: number;
  targetAttendance: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  xpValue: number;
  icon: string;
}

export interface CloudNote {
  id: string;
  title: string;
  content: string;
  date: string;
  tags: string[];
  drawing?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  category: string;
  quantity: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'exam' | 'assignment' | 'lab' | 'class';
  date: string;
  time: string;
  completed: boolean;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  score: number;
  college: string;
}

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  xp: number;
  level: number;
  streak: number;
  achievements: Achievement[];
  notes: CloudNote[];
  cart: CartItem[];
  events: CalendarEvent[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  leaderboard: LeaderboardUser[];
  addXP: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  addNote: (note: Omit<CloudNote, 'id' | 'date'>) => void;
  updateNote: (id: string, updates: Partial<CloudNote>) => void;
  deleteNote: (id: string) => void;
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  toggleEvent: (id: string) => void;
  addEvent: (event: Omit<CalendarEvent, 'id' | 'completed'>) => void;
  incrementStreak: () => void;
  submitQuizScore: (score: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'dark';
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const [user, setUser] = useState<UserProfile>({
    name: 'Pranav Sharma',
    college: 'IIT Hyderabad',
    branch: 'Computer Science & Engineering',
    semester: 6,
    cgpa: 8.74,
    attendance: 72.5,
    credits: 92,
    targetAttendance: 75
  });

  const [xp, setXp] = useState(2350);
  const [level, setLevel] = useState(4);
  const [streak, setStreak] = useState(12);

  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: 'first_code', title: 'Code Cadet', description: 'Compile your first project using the code editor', unlocked: true, xpValue: 100, icon: 'Terminal' },
    { id: 'lab_master', title: 'Lab Guru', description: 'Simulate a virtual electrical circuit successfully', unlocked: false, xpValue: 200, icon: 'Cpu' },
    { id: 'resume_scan', title: 'ATS Approved', description: 'Achieve an ATS score above 80% in the resume grader', unlocked: false, xpValue: 150, icon: 'FileCheck' },
    { id: 'interview_pass', title: 'Interview Ready', description: 'Complete a simulated placement interview session', unlocked: false, xpValue: 250, icon: 'MessageSquare' },
    { id: 'lecture_notes', title: 'Class Scribe', description: 'Record a lecture and compile flashcards using Speech-to-Text', unlocked: false, xpValue: 100, icon: 'Volume2' },
  ]);

  const [notes, setNotes] = useState<CloudNote[]>([
    { id: '1', title: 'Laplace Transform formulas', content: 'L{sin(at)} = a / (s^2 + a^2)\nL{cos(at)} = s / (s^2 + a^2)\nL{e^(at)} = 1 / (s - a)\nL{t^n} = n! / s^(n+1)', date: '2026-07-06', tags: ['Math', 'Differential Equations'] },
    { id: '2', title: 'BJT Amplifier configurations', content: 'Common Emitter has high voltage and current gain.\nCommon Collector (Emitter Follower) has high input impedance, low output impedance, and voltage gain < 1.', date: '2026-07-05', tags: ['Electronics', 'Lab'] }
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'e1', title: 'Operating Systems Quiz', type: 'exam', date: '2026-07-08', time: '10:00 AM', completed: false },
    { id: 'e2', title: 'VLSI Circuit Design Lab', type: 'lab', date: '2026-07-09', time: '02:00 PM', completed: false },
    { id: 'e3', title: 'Compiler Construction Assign #3', type: 'assignment', date: '2026-07-11', time: '11:59 PM', completed: false },
    { id: 'e4', title: 'Mock Interview Prep Session', type: 'class', date: '2026-07-07', time: '04:00 PM', completed: true }
  ]);

  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([
    { rank: 1, name: 'Siddharth Roy', score: 98, college: 'IIT Bombay' },
    { rank: 2, name: 'Neha Gupta', score: 92, college: 'IIT Hyderabad' },
    { rank: 3, name: 'Ayush Verma', score: 88, college: 'BITS Pilani' },
    { rank: 4, name: 'Pranav Sharma', score: 85, college: 'IIT Hyderabad' },
    { rank: 5, name: 'Tanya Sen', score: 79, college: 'DTU Delhi' }
  ]);

  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
  }, [isAuthenticated]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const addXP = (amount: number) => {
    setXp((prevXp) => {
      const nextXp = prevXp + amount;
      const nextLevel = Math.floor(nextXp / 1000) + 1;
      if (nextLevel > level) {
        setLevel(nextLevel);
        triggerLevelUpConfetti();
      }
      return nextXp;
    });
  };

  const triggerLevelUpConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === id && !ach.unlocked) {
          addXP(ach.xpValue);
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
          });
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
          });
          return { ...ach, unlocked: true };
        }
        return ach;
      })
    );
  };

  const addNote = (newNote: Omit<CloudNote, 'id' | 'date'>) => {
    const note: CloudNote = {
      ...newNote,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setNotes((prev) => [note, ...prev]);
    addXP(50);
  };

  const updateNote = (id: string, updates: Partial<CloudNote>) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const toggleEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const nextCompleted = !e.completed;
          if (nextCompleted) addXP(30);
          return { ...e, completed: nextCompleted };
        }
        return e;
      })
    );
  };

  const addEvent = (event: Omit<CalendarEvent, 'id' | 'completed'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: Date.now().toString(),
      completed: false
    };
    setEvents((prev) => [...prev, newEvent]);
    addXP(20);
  };

  const incrementStreak = () => {
    setStreak((prev) => prev + 1);
    addXP(100);
    confetti({
      particleCount: 60,
      spread: 40
    });
  };

  const submitQuizScore = (score: number) => {
    // Add user score to leaderboard
    setLeaderboard((prev) => {
      const updated = prev.map((u) => {
        if (u.name === user.name) {
          const newScore = Math.max(u.score, score);
          return { ...u, score: newScore };
        }
        return u;
      });
      // Sort and recalculate ranks
      return updated
        .sort((a, b) => b.score - a.score)
        .map((u, i) => ({ ...u, rank: i + 1 }));
    });
    addXP(Math.round(score * 5)); // 5 XP per percentage point
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        user,
        setUser,
        isAuthenticated,
        setIsAuthenticated,
        xp,
        level,
        streak,
        achievements,
        notes,
        cart,
        events,
        activeTab,
        setActiveTab,
        leaderboard,
        addXP,
        unlockAchievement,
        addNote,
        updateNote,
        deleteNote,
        addToCart,
        removeFromCart,
        toggleEvent,
        addEvent,
        incrementStreak,
        submitQuizScore
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
