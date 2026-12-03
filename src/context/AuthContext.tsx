import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole, MCQPracticeSet, StudyScheduleData, StudentRecord, CohortAnalytics, UploadedPdfRecord, MockExamPaper, ExamQuestion, MistakeQuestionItem } from '../types';
import { INITIAL_STUDENT_USER, MOCK_PRACTICE_SETS, INITIAL_SCHEDULE, MOCK_STUDENTS_LIST, MOCK_COHORT_ANALYTICS, INITIAL_DEFAULT_PDFS } from '../mockData';
import { NBT_TEST_01_CELL_PAPER } from '../data/nbtTest01Cell';
import { NBT_TEST_02_CELL_CYCLE_PAPER } from '../data/nbtTest02CellCycle';
import { NBT_TEST_02_BREATHING_PAPER } from '../data/nbtTest02Breathing';
import { NBT_TEST_03_CIRCULATION_PAPER } from '../data/nbtTest03Circulation';
import { NBT_TEST_05_LOCOMOTION_PAPER } from '../data/nbtTest05Locomotion';
import { getFirebaseAuth, firebaseConfig, isFirebaseConfigured } from '../lib/firebase';
import { signOut, GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { 
  saveUserProfileToFirestore, 
  fetchUserProfileFromFirestore, 
  subscribeToStudentsFromFirestore, 
  deleteStudentFromFirestore,
  savePracticeSetToFirestore,
  subscribeToUserPracticeSets,
  saveUploadedPdfToFirestore,
  subscribeToUploadedPdfsFromFirestore,
  deleteUploadedPdfFromFirestore,
  saveCustomExamPaperToFirestore,
  subscribeToCustomExamPapers,
  deleteCustomExamPaperFromFirestore,
  recordGlobalDeletedExamPaper,
  removeGlobalDeletedExamPaperKeys,
  subscribeToDeletedExamPapers,
  buildMistakeQuestionId,
  saveMistakeQuestionsBatchToFirestore,
  subscribeToUserMistakeQuestions,
  deleteMistakeQuestionFromFirestore
} from '../lib/firestore';
import { wakeLockManager } from '../lib/wakeLock';

interface AuthContextType {
  currentUser: UserProfile | null;
  isLoggedIn: boolean;
  loginWithGoogle: () => Promise<{ success: boolean; isCancelled?: boolean; error?: string }>;
  logout: () => void;
  practiceSets: MCQPracticeSet[];
  addPracticeSet: (set: MCQPracticeSet) => void;
  uploadedPdfs: UploadedPdfRecord[];
  addUploadedPdf: (pdf: UploadedPdfRecord) => void;
  deleteUploadedPdf: (id: string) => Promise<void>;
  customExamPapers: MockExamPaper[];
  addCustomExamPaper: (paper: MockExamPaper) => Promise<void>;
  deleteCustomExamPaper: (codeOrId: string) => Promise<void>;
  generateRandomExamFromStoredPdfs: (count?: number, subject?: string, durationMinutes?: number) => MockExamPaper | null;
  schedule: StudyScheduleData;
  updateSchedule: (newSchedule: StudyScheduleData) => void;
  toggleScheduleTask: (dayIndex: number, sessionIndex: number) => void;
  studentsList: StudentRecord[];
  addStudent: (student: Omit<StudentRecord, 'id' | 'joinDate' | 'lastActive'>) => void;
  deleteStudent: (id: string, email?: string) => Promise<void>;
  updateStudentRole: (id: string, role: UserRole) => void;
  updateStudentStatus: (id: string, status: 'Active' | 'Inactive' | 'Flagged') => void;
  cohortAnalytics: CohortAnalytics;
  activeView: string;
  setActiveView: (view: string) => void;
  examMakerTab: 'pdf-extract' | 'random-test' | 'pre-made' | 'my-library' | 'mistake-folder';
  setExamMakerTab: (tab: 'pdf-extract' | 'random-test' | 'pre-made' | 'my-library' | 'mistake-folder') => void;
  openMistakeFolder: () => void;
  mistakeQuestions: MistakeQuestionItem[];
  saveMistakeQuestions: (
    items: Array<Omit<MistakeQuestionItem, 'id' | 'userId' | 'missCount' | 'lastMissedAt'>>
  ) => Promise<void>;
  markMistakeQuestionMastered: (mistakeId: string, mastered: boolean) => Promise<void>;
  removeMistakeQuestion: (mistakeId: string) => Promise<void>;
  clearMasteredMistakes: () => Promise<void>;
  selectedPracticeSet: MCQPracticeSet | null;
  setSelectedPracticeSet: (set: MCQPracticeSet | null) => void;
  recordQuestionSolved: (count?: number) => void;
  clearAllTestData: () => void;
  studyTimeTodaySeconds: number;
  streakIncreasedToday: boolean;
  streakBanner: string | null;
  dismissStreakBanner: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  keepScreenAwake: boolean;
  toggleKeepScreenAwake: () => void;
  isScreenWakeLocked: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ACCOUNTS: Record<string, { password: string; profile: UserProfile }> = {};

function getStoredAccounts(): Record<string, { password: string; profile: UserProfile }> {
  try {
    const saved = localStorage.getItem('neet_registered_accounts');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error reading registered accounts from localStorage', e);
  }
  return DEFAULT_ACCOUNTS;
}

function saveStoredAccount(email: string, password: string, profile: UserProfile) {
  try {
    const accounts = getStoredAccounts();
    accounts[email.toLowerCase()] = { password, profile };
    localStorage.setItem('neet_registered_accounts', JSON.stringify(accounts));
  } catch (e) {
    console.error('Error saving account to localStorage', e);
  }
}

function getDeletedStudentKeys(): Set<string> {
  try {
    const raw = localStorage.getItem('neet_deleted_students');
    if (raw) return new Set(JSON.parse(raw));
  } catch (e) {}
  return new Set();
}

function recordDeletedStudent(id: string, email?: string) {
  try {
    const deleted = getDeletedStudentKeys();
    deleted.add(id.toLowerCase());
    if (email) deleted.add(email.toLowerCase());
    localStorage.setItem('neet_deleted_students', JSON.stringify(Array.from(deleted)));
  } catch (e) {
    console.error('Error saving deleted student key', e);
  }
}

function mergeAccountsIntoStudentsList(
  accounts: Record<string, { password: string; profile: UserProfile }>,
  currentStudents: StudentRecord[]
): StudentRecord[] {
  const existingEmails = new Set(currentStudents.map(s => s.email.toLowerCase()));
  const merged = [...currentStudents];

  Object.values(accounts).forEach(({ profile }) => {
    if (!existingEmails.has(profile.email.toLowerCase())) {
      existingEmails.add(profile.email.toLowerCase());
      merged.unshift({
        id: profile.id,
        name: profile.name,
        email: profile.email,
        role: profile.role,
        enrolledSubjects: profile.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
        status: 'Active',
        accuracyRate: profile.overallAccuracy ?? 0,
        testsCompleted: profile.totalQuestionsSolved ?? 0,
        joinDate: 'Just Now',
        lastActive: 'Online Now',
      });
    }
  });

  return merged;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('neet_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [practiceSets, setPracticeSets] = useState<MCQPracticeSet[]>([]);

  const [uploadedPdfs, setUploadedPdfs] = useState<UploadedPdfRecord[]>(() => {
    try {
      const saved = localStorage.getItem('neet_uploaded_pdfs');
      if (saved) {
        const parsed: UploadedPdfRecord[] = JSON.parse(saved);
        return parsed.filter(p => p.uploadedByUserId !== 'nta-official');
      }
      return [];
    } catch {
      return [];
    }
  });

  const BUILTIN_STORED_PAPERS: MockExamPaper[] = [
    NBT_TEST_01_CELL_PAPER,
    NBT_TEST_02_CELL_CYCLE_PAPER,
    NBT_TEST_02_BREATHING_PAPER,
    NBT_TEST_03_CIRCULATION_PAPER,
    NBT_TEST_05_LOCOMOTION_PAPER,
  ];

  const sanitizePaperKey = (raw: string): string =>
    raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);

  const getDeletedBuiltinPaperKeys = (): Set<string> => {
    try {
      const raw = localStorage.getItem('neet_deleted_builtin_custom_papers');
      const arr: string[] = raw ? JSON.parse(raw) : [];
      const keys = new Set<string>();
      arr.filter(Boolean).forEach((k) => {
        keys.add(k);
        const sanitized = sanitizePaperKey(k);
        if (sanitized) keys.add(sanitized);
      });
      return keys;
    } catch {
      return new Set();
    }
  };

  const isPaperDeleted = (paper: MockExamPaper, deletedKeys: Set<string>): boolean => {
    const candidates = [paper.code, paper.id].filter((v): v is string => Boolean(v));
    return candidates.some((c) => deletedKeys.has(c) || deletedKeys.has(sanitizePaperKey(c)));
  };

  const mergeWithBuiltinStoredPapers = (
    papers: MockExamPaper[],
    extraDeletedKeys?: Set<string>
  ): MockExamPaper[] => {
    const deletedKeys = extraDeletedKeys ?? getDeletedBuiltinPaperKeys();
    const map = new Map<string, MockExamPaper>();
    papers.forEach((p) => {
      const key = p.code || p.id || '';
      if (key && !isPaperDeleted(p, deletedKeys)) {
        map.set(key, p);
      }
    });
    BUILTIN_STORED_PAPERS.forEach((bp) => {
      const key = bp.code || bp.id || '';
      if (key && !isPaperDeleted(bp, deletedKeys) && !map.has(key)) {
        map.set(key, bp);
      }
    });
    return Array.from(map.values());
  };

  const [customExamPapers, setCustomExamPapers] = useState<MockExamPaper[]>(() => {
    try {
      const saved = localStorage.getItem('neet_custom_exam_papers');
      const parsed: MockExamPaper[] = saved ? JSON.parse(saved) : [];
      return mergeWithBuiltinStoredPapers(parsed);
    } catch {
      return mergeWithBuiltinStoredPapers([]);
    }
  });

  const [schedule, setSchedule] = useState<StudyScheduleData>(() => {
    const saved = localStorage.getItem('neet_schedule');
    return saved ? JSON.parse(saved) : INITIAL_SCHEDULE;
  });

  const [studentsList, setStudentsList] = useState<StudentRecord[]>(() => {
    const saved = localStorage.getItem('neet_students');
    const baseList: StudentRecord[] = saved ? JSON.parse(saved) : MOCK_STUDENTS_LIST;
    const accounts = getStoredAccounts();
    const merged = mergeAccountsIntoStudentsList(accounts, baseList);
    const deletedKeys = getDeletedStudentKeys();
    return merged.filter(s => !deletedKeys.has(s.id.toLowerCase()) && !deletedKeys.has(s.email.toLowerCase()));
  });

  const [cohortAnalytics, setCohortAnalytics] = useState<CohortAnalytics>(() => {
    const saved = localStorage.getItem('neet_analytics');
    return saved ? JSON.parse(saved) : MOCK_COHORT_ANALYTICS;
  });

  const [activeView, setActiveView] = useState<string>('dashboard');
  const [examMakerTab, setExamMakerTab] = useState<'pdf-extract' | 'random-test' | 'pre-made' | 'my-library' | 'mistake-folder'>('pdf-extract');
  const [mistakeQuestions, setMistakeQuestions] = useState<MistakeQuestionItem[]>([]);
  const [selectedPracticeSet, setSelectedPracticeSet] = useState<MCQPracticeSet | null>(null);
  const [streakBanner, setStreakBanner] = useState<string | null>(null);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(() => !isFirebaseConfigured);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('neet_ai_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'light';
  });

  useEffect(() => {
    try {
      localStorage.setItem('neet_ai_theme', theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Screen Wake Lock State (Keeps screen ON during study sessions & exams)
  const [keepScreenAwake, setKeepScreenAwake] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('neet_keep_screen_awake');
      return saved !== null ? JSON.parse(saved) : true; // Default to TRUE so user screen never turns off
    } catch {
      return true;
    }
  });

  const [isScreenWakeLocked, setIsScreenWakeLocked] = useState<boolean>(wakeLockManager.isLocked());

  useEffect(() => {
    const unsub = wakeLockManager.subscribe((active) => {
      setIsScreenWakeLocked(active);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('neet_keep_screen_awake', JSON.stringify(keepScreenAwake));
      if (keepScreenAwake) {
        wakeLockManager.requestLock('app-wide-study');
      } else {
        wakeLockManager.releaseLock('app-wide-study');
      }
    } catch (e) {}
  }, [keepScreenAwake]);

  const toggleKeepScreenAwake = () => {
    setKeepScreenAwake((prev) => !prev);
  };

  const dismissStreakBanner = () => setStreakBanner(null);

  const recordQuestionSolved = (count: number = 1) => {
    setCurrentUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        totalQuestionsSolved: (prev.totalQuestionsSolved || 0) + count,
      };
    });
  };

  // Study timer: spending 45 mins on the app increases the streak of the student
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') return;

    const timer = setInterval(() => {
      setCurrentUser((prev) => {
        if (!prev) return null;
        const todayStr = new Date().toDateString();
        const currentStreakDate = prev.lastStreakDate || '';
        const currentSeconds = prev.studyTimeTodaySeconds || 0;
        
        const nextSeconds = currentSeconds + 5;
        const targetSeconds = 45 * 60; // 45 minutes = 2700 seconds

        if (nextSeconds >= targetSeconds && currentStreakDate !== todayStr) {
          const newStreak = (prev.studyStreak || 0) + 1;
          setStreakBanner(`🎉 Milestone Reached: You spent 45 minutes studying today! Your study streak increased to ${newStreak} days 🔥`);
          return {
            ...prev,
            studyTimeTodaySeconds: nextSeconds,
            studyStreak: newStreak,
            lastStreakDate: todayStr,
            studyHoursThisWeek: (prev.studyHoursThisWeek || 0) + 0.75
          };
        }

        return {
          ...prev,
          studyTimeTodaySeconds: nextSeconds
        };
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [currentUser?.id]);

  const syncProfileToStudentsList = (profile: UserProfile) => {
    // Asynchronously save to Firestore database
    saveUserProfileToFirestore(profile);

    setStudentsList((prev) => {
      const exists = prev.some((s) => s.email.toLowerCase() === profile.email.toLowerCase());
      if (exists) return prev;
      const newRecord: StudentRecord = {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        role: profile.role,
        enrolledSubjects: profile.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
        status: 'Active',
        accuracyRate: profile.overallAccuracy ?? 0,
        testsCompleted: profile.totalQuestionsSolved || 0,
        joinDate: 'Just Now',
        lastActive: 'Online Now',
      };
      return [newRecord, ...prev];
    });

    setCohortAnalytics((prev) => ({
      ...prev,
      totalStudents: prev.totalStudents + 1,
    }));
  };

  // Track Firebase Auth session readiness
  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setIsAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const userEmail = (fbUser.email || '').trim().toLowerCase();
        setCurrentUser((prev) => {
          if (prev && prev.id === fbUser.uid) return prev;
          const isOwner = userEmail === 'vaibhavvarshney.in@gmail.com';
          return {
            id: fbUser.uid,
            name: fbUser.displayName || prev?.name || userEmail.split('@')[0] || 'NEET Aspirant',
            email: userEmail,
            role: prev?.role || (isOwner ? 'owner' : 'student'),
            avatar: fbUser.photoURL || prev?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userEmail)}`,
            enrolledSubjects: prev?.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
            targetExams: prev?.targetExams || [{ name: 'NEET UG Official Entrance Exam', date: 'May 03', daysLeft: 42 }],
            studyStreak: prev?.studyStreak ?? 0,
            overallAccuracy: prev?.overallAccuracy ?? 0,
            totalQuestionsSolved: prev?.totalQuestionsSolved ?? 0,
            studyHoursThisWeek: prev?.studyHoursThisWeek ?? 0,
            studyTimeTodaySeconds: prev?.studyTimeTodaySeconds ?? 0,
            lastStreakDate: prev?.lastStreakDate,
          };
        });
      } else {
        setCurrentUser(null);
      }
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Save currentUser to localStorage & sync to Firestore on change
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('neet_user', JSON.stringify(currentUser));
      if (isAuthReady) {
        saveUserProfileToFirestore(currentUser).catch((err) => {
          console.warn('Firestore profile sync note:', err);
        });
      }
    } else {
      localStorage.removeItem('neet_user');
    }
  }, [currentUser, isAuthReady]);

  // Subscribe to realtime updates from Firestore for student directory (Owner only)
  useEffect(() => {
    if (!isAuthReady || !currentUser || currentUser.role !== 'owner') return;
    const unsubscribe = subscribeToStudentsFromFirestore((firestoreStudents) => {
      setStudentsList((prev) => {
        const merged = mergeAccountsIntoStudentsList(getStoredAccounts(), prev);
        const map = new Map<string, StudentRecord>();

        merged.forEach((s) => map.set(s.email.toLowerCase(), s));
        firestoreStudents.forEach((fs) => map.set(fs.email.toLowerCase(), fs));

        const deletedKeys = getDeletedStudentKeys();
        return Array.from(map.values()).filter(
          (s) => !deletedKeys.has(s.id.toLowerCase()) && !deletedKeys.has(s.email.toLowerCase())
        );
      });
    });

    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id, currentUser?.role]);

  // Sync user-isolated practice sets whenever currentUser changes
  useEffect(() => {
    if (!currentUser) {
      setPracticeSets([]);
      return;
    }

    const userKey = `neet_practice_sets_${currentUser.id}`;
    const saved = localStorage.getItem(userKey);
    if (saved) {
      try {
        const parsed: MCQPracticeSet[] = JSON.parse(saved);
        const uniqueSetsMap = new Map<string, MCQPracticeSet>();
        parsed.forEach((s) => uniqueSetsMap.set(s.id, s));
        setPracticeSets(Array.from(uniqueSetsMap.values()));
      } catch (e) {}
    } else if (currentUser.id === INITIAL_STUDENT_USER.id || currentUser.email === 'aarav.sharma@neet.edu.in') {
      const uniqueSetsMap = new Map<string, MCQPracticeSet>();
      MOCK_PRACTICE_SETS.forEach((s) => uniqueSetsMap.set(s.id, s));
      setPracticeSets(Array.from(uniqueSetsMap.values()));
    } else {
      setPracticeSets([]);
    }

    if (!isAuthReady) return;

    const unsubscribe = subscribeToUserPracticeSets(currentUser.id, (firestoreSets) => {
      if (firestoreSets && firestoreSets.length > 0) {
        const uniqueSetsMap = new Map<string, MCQPracticeSet>();
        firestoreSets.forEach((s) => uniqueSetsMap.set(s.id, s));
        const uniqueSets = Array.from(uniqueSetsMap.values());
        setPracticeSets(uniqueSets);
        try {
          localStorage.setItem(userKey, JSON.stringify(uniqueSets));
        } catch (e) {}
      }
    });

    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id]);

  // Subscribe to uploaded PDFs when authenticated
  useEffect(() => {
    if (!isAuthReady || !currentUser) return;
    const isOwner = currentUser.role === 'owner';
    const unsubscribe = subscribeToUploadedPdfsFromFirestore(currentUser.id, isOwner, (firestorePdfs) => {
      const existingIds = new Set(firestorePdfs.map((p) => p.id));
      const missingDefaults = INITIAL_DEFAULT_PDFS.filter((p) => !existingIds.has(p.id));
      const mergedPdfs = [...firestorePdfs, ...missingDefaults];
      setUploadedPdfs(mergedPdfs);
      try {
        localStorage.setItem('neet_uploaded_pdfs', JSON.stringify(mergedPdfs));
      } catch (e) {}
    });
    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id, currentUser?.role]);

  // Subscribe to live Firestore Custom Exam Papers when authenticated
  useEffect(() => {
    if (!isAuthReady || !currentUser) return;
    const isOwner = currentUser.role === 'owner';
    const unsubscribe = subscribeToCustomExamPapers(currentUser.id, isOwner, (firestorePapers) => {
      const deletedKeys = getDeletedBuiltinPaperKeys();
      setCustomExamPapers((prev) => {
        const map = new Map<string, MockExamPaper>();
        prev.forEach((p) => {
          const k = p.code || p.id || '';
          if (k && !isPaperDeleted(p, deletedKeys)) map.set(k, p);
        });
        (firestorePapers || []).forEach((p) => {
          const k = p.code || p.id || '';
          if (k && !isPaperDeleted(p, deletedKeys)) map.set(k, p);
        });
        const merged = mergeWithBuiltinStoredPapers(
          Array.from(map.values()).filter((p) => p.code || p.id),
          deletedKeys
        );
        try {
          localStorage.setItem('neet_custom_exam_papers', JSON.stringify(merged));
        } catch (e) {}
        return merged;
      });
    });
    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id, currentUser?.role]);

  // Subscribe to owner-managed global deleted exam registry so deleted papers disappear for all users
  useEffect(() => {
    if (!isAuthReady || !currentUser) return;
    const isOwner = currentUser.role === 'owner';
    const unsubscribe = subscribeToDeletedExamPapers((remoteDeletedKeys) => {
      const deletedSet = new Set<string>();
      if (isOwner) {
        getDeletedBuiltinPaperKeys().forEach((k) => deletedSet.add(k));
      }
      remoteDeletedKeys.forEach((k) => {
        if (k) {
          deletedSet.add(k);
          const sanitized = sanitizePaperKey(k);
          if (sanitized) deletedSet.add(sanitized);
        }
      });

      try {
        localStorage.setItem(
          'neet_deleted_builtin_custom_papers',
          JSON.stringify(Array.from(deletedSet))
        );
      } catch (e) {}

      setCustomExamPapers((prev) => {
        const next = mergeWithBuiltinStoredPapers(prev, deletedSet);
        try {
          localStorage.setItem('neet_custom_exam_papers', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    });
    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id, currentUser?.role]);

  // Sync user-isolated Wrong & Skipped Questions folder from localStorage & Firestore
  useEffect(() => {
    if (!currentUser) {
      setMistakeQuestions([]);
      return;
    }

    const storageKey = `neet_mistake_questions_${currentUser.id}`;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: MistakeQuestionItem[] = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setMistakeQuestions(parsed);
        }
      } else {
        setMistakeQuestions([]);
      }
    } catch {
      setMistakeQuestions([]);
    }

    if (!isAuthReady) return;

    const unsubscribe = subscribeToUserMistakeQuestions(currentUser.id, (remoteItems) => {
      setMistakeQuestions((prev) => {
        const mergedMap = new Map<string, MistakeQuestionItem>();
        prev.forEach((item) => {
          if (item.id) mergedMap.set(item.id, item);
        });
        remoteItems.forEach((item) => {
          if (item.id) mergedMap.set(item.id, item);
        });
        const merged = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime()
        );
        try {
          localStorage.setItem(storageKey, JSON.stringify(merged));
        } catch (e) {}
        return merged;
      });
    });

    return () => unsubscribe();
  }, [isAuthReady, currentUser?.id]);

  useEffect(() => {
    localStorage.setItem('neet_schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('neet_students', JSON.stringify(studentsList));

    if (studentsList.length === 0) {
      setCohortAnalytics({
        totalStudents: 0,
        activeStudentsToday: 0,
        averageAccuracy: 0,
        totalExamsGenerated: 0,
        pdfUploadsCount: 0,
        studyHoursLogged: 0,
        weakTopicsCohort: [],
        subjectPerformance: [
          { subject: 'NEET Zoology', avgScore: 0, activeStudents: 0 },
          { subject: 'NEET Botany', avgScore: 0, activeStudents: 0 },
          { subject: 'NEET Chemistry', avgScore: 0, activeStudents: 0 },
          { subject: 'NEET Physics', avgScore: 0, activeStudents: 0 }
        ],
        dailyUsageTrend: [
          { day: 'Mon', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Tue', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Wed', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Thu', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Fri', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Sat', activeUsers: 0, practiceSetsSolved: 0 },
          { day: 'Sun', activeUsers: 0, practiceSetsSolved: 0 }
        ]
      });
    } else {
      const totalStudents = studentsList.length;
      const activeStudentsToday = studentsList.filter(
        (s) => s.status === 'Active' || s.lastActive === 'Online Now' || s.lastActive?.includes('Today') || s.lastActive?.includes('Just Now')
      ).length;
      const totalAccuracySum = studentsList.reduce((acc, s) => acc + (s.accuracyRate || 0), 0);
      const avgAccuracy = Math.round(totalAccuracySum / totalStudents);
      const totalExams = studentsList.reduce((acc, s) => acc + (s.testsCompleted || 0), 0);

      setCohortAnalytics((prev) => ({
        ...prev,
        totalStudents,
        activeStudentsToday,
        averageAccuracy: avgAccuracy,
        totalExamsGenerated: totalExams,
        subjectPerformance: prev.subjectPerformance.map((sp) => ({
          ...sp,
          activeStudents: studentsList.filter((s) => s.enrolledSubjects.some((sub) => sub.toLowerCase().includes(sp.subject.toLowerCase()))).length
        }))
      }));
    }
  }, [studentsList]);

  useEffect(() => {
    localStorage.setItem('neet_analytics', JSON.stringify(cohortAnalytics));
  }, [cohortAnalytics]);

  const loginWithGoogle = async (): Promise<{ success: boolean; isCancelled?: boolean; error?: string }> => {
    try {
      const auth = getFirebaseAuth();
      if (!auth) {
        return {
          success: false,
          error: 'Google Sign-In is not configured yet. Please add your Firebase Web Config to firebase-applet-config.json and enable the Google provider in Firebase Authentication.'
        };
      }
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userEmail = (user.email || '').trim().toLowerCase();
      if (!userEmail) {
        return { success: false, error: 'Could not retrieve email address from your Google account.' };
      }

      const existingProfile = await fetchUserProfileFromFirestore(userEmail, user.uid);
      const isOwner =
        existingProfile?.role === 'owner' ||
        userEmail === 'vaibhavvarshney.in@gmail.com';

      const profileToUse: UserProfile = {
        id: user.uid,
        name: user.displayName || existingProfile?.name || userEmail.split('@')[0] || 'NEET Aspirant',
        email: userEmail,
        role: isOwner ? 'owner' : 'student',
        avatar: user.photoURL || existingProfile?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userEmail)}`,
        enrolledSubjects: existingProfile?.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
        targetExams: existingProfile?.targetExams || [
          { name: 'NEET UG Official Entrance Exam', date: 'May 03', daysLeft: 42 }
        ],
        studyStreak: existingProfile?.studyStreak ?? 0,
        overallAccuracy: existingProfile?.overallAccuracy ?? 0,
        totalQuestionsSolved: existingProfile?.totalQuestionsSolved ?? 0,
        studyHoursThisWeek: existingProfile?.studyHoursThisWeek ?? 0,
        studyTimeTodaySeconds: existingProfile?.studyTimeTodaySeconds ?? 0,
        lastStreakDate: existingProfile?.lastStreakDate,
      };

      await saveUserProfileToFirestore(profileToUse);
      syncProfileToStudentsList(profileToUse);
      setCurrentUser(profileToUse);
      setActiveView(isOwner ? 'owner' : 'dashboard');
      return { success: true };
    } catch (err: any) {
      const errorCode = err?.code || '';
      const errorMessage = err?.message || '';

      // User closed popup or cancelled request - this is an expected user action, not a system failure
      if (
        errorCode === 'auth/popup-closed-by-user' ||
        errorCode === 'auth/cancelled-popup-request' ||
        errorMessage.includes('popup-closed-by-user') ||
        errorMessage.includes('cancelled-popup-request')
      ) {
        return { success: false, isCancelled: true };
      }

      console.warn('Google Auth note:', errorCode, errorMessage);

      let userFriendlyError = `Google Sign-In failed${errorCode ? ` (${errorCode})` : ''}. Please try again.`;
      if (errorCode === 'auth/popup-blocked' || errorMessage.includes('popup-blocked')) {
        userFriendlyError = 'The Google Sign-In pop-up was blocked by your browser. Please allow pop-ups for this site.';
      } else if (errorCode === 'auth/unauthorized-domain' || errorMessage.includes('unauthorized-domain')) {
        userFriendlyError = 'This domain is not added to Firebase Authentication > Settings > Authorized domains.';
      } else if (errorCode === 'auth/network-request-failed' || errorMessage.includes('network-request-failed')) {
        userFriendlyError = 'Network connection issue during Google Sign-In. Please check your connection and try again.';
      } else if (errorCode === 'auth/account-exists-with-different-credential') {
        userFriendlyError = 'An account already exists with this email using a different sign-in method.';
      } else if (errorCode === 'auth/operation-not-allowed') {
        userFriendlyError = 'Google Sign-In is not enabled in your Firebase Authentication Console.';
      } else if (
        errorCode === 'auth/invalid-api-key' ||
        errorMessage.includes('api-key-not-valid') ||
        errorMessage.includes('API_KEY_INVALID')
      ) {
        userFriendlyError = 'The Firebase API key in your configuration is invalid. Please update firebase-applet-config.json with a valid Firebase Web Config.';
      } else if (errorCode === 'auth/configuration-not-found') {
        userFriendlyError = 'Firebase Authentication is not configured for this project. Enable Authentication and the Google provider in Firebase Console.';
      } else if (errorCode === 'auth/auth-domain-config-required') {
        userFriendlyError = 'Firebase authDomain is missing in firebase-applet-config.json.';
      } else if (errorCode === 'auth/internal-error') {
        userFriendlyError = 'Firebase Auth encountered an internal error. Verify your Firebase config, authorized domains, and third-party cookie settings.';
      }

      return { success: false, error: userFriendlyError };
    }
  };

  const logout = () => {
    try {
      if (firebaseConfig.apiKey) {
        const auth = getFirebaseAuth();
        if (auth) signOut(auth);
      }
    } catch {
      // ignore
    }
    setCurrentUser(null);
    setActiveView('login');
    localStorage.removeItem('neet_user');
  };

  const clearAllTestData = () => {
    localStorage.removeItem('neet_user');
    localStorage.removeItem('neet_practice_sets');
    localStorage.removeItem('neet_schedule');
    localStorage.removeItem('neet_students');
    localStorage.removeItem('neet_analytics');
    setPracticeSets([]);
    setSchedule(INITIAL_SCHEDULE);
    setStudentsList([]);
    setCohortAnalytics(MOCK_COHORT_ANALYTICS);
    logout();
  };

  const addPracticeSet = (newSet: MCQPracticeSet) => {
    const stampedSet: MCQPracticeSet = {
      ...newSet,
      userId: currentUser?.id,
      userEmail: currentUser?.email,
    };

    setPracticeSets((prev) => {
      const filtered = prev.filter(p => p.id !== stampedSet.id);
      const updated = [stampedSet, ...filtered];
      if (currentUser) {
        try {
          localStorage.setItem(`neet_practice_sets_${currentUser.id}`, JSON.stringify(updated));
        } catch (e) {}
      }
      return updated;
    });

    if (currentUser) {
      savePracticeSetToFirestore(currentUser.id, stampedSet);
    }

    recordQuestionSolved(newSet.questions.length);
  };

  const addUploadedPdf = (pdfRecord: UploadedPdfRecord) => {
    setUploadedPdfs((prev) => {
      const updated = [pdfRecord, ...prev];
      try {
        localStorage.setItem('neet_uploaded_pdfs', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    saveUploadedPdfToFirestore(pdfRecord);

    setCohortAnalytics((prev) => ({
      ...prev,
      pdfUploadsCount: prev.pdfUploadsCount + 1,
    }));
  };

  const deleteUploadedPdf = async (pdfId: string) => {
    setUploadedPdfs((prev) => {
      const updated = prev.filter((p) => p.id !== pdfId);
      try {
        localStorage.setItem('neet_uploaded_pdfs', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    await deleteUploadedPdfFromFirestore(pdfId);

    setCohortAnalytics((prev) => ({
      ...prev,
      pdfUploadsCount: Math.max(0, prev.pdfUploadsCount - 1),
    }));
  };

  const openMistakeFolder = () => {
    setExamMakerTab('mistake-folder');
    setActiveView('exam');
  };

  const saveMistakeQuestions = async (
    items: Array<Omit<MistakeQuestionItem, 'id' | 'userId' | 'missCount' | 'lastMissedAt'>>
  ) => {
    if (!currentUser || items.length === 0) return;

    const nowIso = new Date().toISOString();
    const storageKey = `neet_mistake_questions_${currentUser.id}`;
    const upsertedItems: MistakeQuestionItem[] = [];

    setMistakeQuestions((prev) => {
      const map = new Map<string, MistakeQuestionItem>();
      prev.forEach((p) => map.set(p.id, p));

      items.forEach((raw) => {
        const id = buildMistakeQuestionId(raw.questionText, raw.correctOptionIndex);
        const existing = map.get(id);
        const nextItem: MistakeQuestionItem = {
          ...raw,
          id,
          userId: currentUser.id,
          missCount: existing ? Math.min(1000, (existing.missCount || 1) + 1) : 1,
          mastered: false,
          lastMissedAt: nowIso,
        };
        map.set(id, nextItem);
        upsertedItems.push(nextItem);
      });

      const updated = Array.from(map.values()).sort(
        (a, b) => new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime()
      );
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    if (upsertedItems.length > 0) {
      await saveMistakeQuestionsBatchToFirestore(currentUser.id, upsertedItems);
    }
  };

  const markMistakeQuestionMastered = async (mistakeId: string, mastered: boolean) => {
    if (!currentUser) return;
    const storageKey = `neet_mistake_questions_${currentUser.id}`;
    let updatedTarget: MistakeQuestionItem | null = null;

    setMistakeQuestions((prev) => {
      const updated = prev.map((item) => {
        if (item.id === mistakeId) {
          updatedTarget = { ...item, mastered };
          return updatedTarget;
        }
        return item;
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    if (updatedTarget) {
      await saveMistakeQuestionsBatchToFirestore(currentUser.id, [updatedTarget]);
    }
  };

  const removeMistakeQuestion = async (mistakeId: string) => {
    if (!currentUser) return;
    const storageKey = `neet_mistake_questions_${currentUser.id}`;
    setMistakeQuestions((prev) => {
      const updated = prev.filter((item) => item.id !== mistakeId);
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    await deleteMistakeQuestionFromFirestore(currentUser.id, mistakeId);
  };

  const clearMasteredMistakes = async () => {
    if (!currentUser) return;
    const toRemove = mistakeQuestions.filter((m) => m.mastered);
    if (toRemove.length === 0) return;
    const storageKey = `neet_mistake_questions_${currentUser.id}`;
    setMistakeQuestions((prev) => {
      const updated = prev.filter((item) => !item.mastered);
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    await Promise.all(toRemove.map((m) => deleteMistakeQuestionFromFirestore(currentUser.id, m.id)));
  };

  const addCustomExamPaper = async (paper: MockExamPaper) => {
    const stampedPaper: MockExamPaper = {
      ...paper,
      id: paper.code || paper.id || `exam-${Date.now()}`,
      code: paper.code || `PDF-EXAM-${Date.now().toString().slice(-6)}`,
      uploadedByEmail: currentUser?.email || paper.uploadedByEmail || '',
      createdAt: paper.createdAt || new Date().toISOString(),
      isUserUploaded: true
    };

    if (currentUser?.role === 'owner') {
      const deletedKeys = getDeletedBuiltinPaperKeys();
      const keysToRestore = [stampedPaper.code, stampedPaper.id].filter((v): v is string => Boolean(v));
      let changed = false;
      keysToRestore.forEach((k) => {
        if (deletedKeys.delete(k)) changed = true;
        if (deletedKeys.delete(sanitizePaperKey(k))) changed = true;
      });
      if (changed) {
        try {
          localStorage.setItem('neet_deleted_builtin_custom_papers', JSON.stringify(Array.from(deletedKeys)));
        } catch (e) {}
      }
      await removeGlobalDeletedExamPaperKeys(keysToRestore);
    }

    setCustomExamPapers((prev) => {
      const filtered = prev.filter(p => (p.code !== stampedPaper.code && p.id !== stampedPaper.id));
      const updated = [stampedPaper, ...filtered];
      try {
        localStorage.setItem('neet_custom_exam_papers', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    await saveCustomExamPaperToFirestore(stampedPaper, currentUser?.id, currentUser?.email);

    setCohortAnalytics((prev) => ({
      ...prev,
      totalExamsGenerated: prev.totalExamsGenerated + 1,
    }));
  };

  const deleteCustomExamPaper = async (codeOrId: string) => {
    if (currentUser?.role !== 'owner') {
      return;
    }

    const targetPaper = customExamPapers.find((p) => p.code === codeOrId || p.id === codeOrId);
    const keysToDelete = Array.from(
      new Set(
        [codeOrId, targetPaper?.code, targetPaper?.id]
          .filter((v): v is string => Boolean(v && v.trim()))
          .flatMap((v) => [v.trim(), sanitizePaperKey(v)])
      )
    );

    const deletedKeys = getDeletedBuiltinPaperKeys();
    keysToDelete.forEach((k) => deletedKeys.add(k));
    try {
      localStorage.setItem('neet_deleted_builtin_custom_papers', JSON.stringify(Array.from(deletedKeys)));
    } catch (e) {}

    setCustomExamPapers((prev) => {
      const updated = prev.filter(p => p.code !== codeOrId && p.id !== codeOrId);
      try {
        localStorage.setItem('neet_custom_exam_papers', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    await recordGlobalDeletedExamPaper(keysToDelete);
    await deleteCustomExamPaperFromFirestore(targetPaper?.code || targetPaper?.id || codeOrId, currentUser?.id);
  };

  const generateRandomExamFromStoredPdfs = (
    count: number = 45,
    subjectFilter?: string,
    durationMinutes: number = 180
  ): MockExamPaper | null => {
    // Gather all questions from customExamPapers and uploadedPdfs
    const questionPool: ExamQuestion[] = [];
    const seenTexts = new Set<string>();

    // 1. From customExamPapers
    customExamPapers.forEach((paper) => {
      if (Array.isArray(paper.questions)) {
        paper.questions.forEach((q) => {
          const norm = q.questionText.toLowerCase().trim();
          if (!seenTexts.has(norm)) {
            seenTexts.add(norm);
            questionPool.push(q);
          }
        });
      }
    });

    // 2. From uploadedPdfs that might contain fullExamData or extracted questions
    uploadedPdfs.forEach((pdf) => {
      if (pdf.fullExamData && Array.isArray(pdf.fullExamData.questions)) {
        pdf.fullExamData.questions.forEach((q) => {
          const norm = q.questionText.toLowerCase().trim();
          if (!seenTexts.has(norm)) {
            seenTexts.add(norm);
            questionPool.push(q);
          }
        });
      }
    });

    if (questionPool.length === 0) {
      return null;
    }

    // Filter by subject if specified
    let filteredPool = questionPool;
    if (subjectFilter && subjectFilter !== 'All Subjects' && subjectFilter !== 'Full NTA NEET UG Syllabus') {
      const sub = subjectFilter.toLowerCase();
      const matched = questionPool.filter((q) =>
        (q.topic && q.topic.toLowerCase().includes(sub)) ||
        (q.questionText && q.questionText.toLowerCase().includes(sub))
      );
      if (matched.length > 0) {
        filteredPool = matched;
      }
    }

    // Shuffle pool using Fisher-Yates
    const shuffled = [...filteredPool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const selectedQuestions = shuffled.slice(0, Math.min(count, shuffled.length)).map((q, idx) => ({
      ...q,
      id: `random-pdf-q-${idx + 1}-${Date.now().toString().slice(-4)}`,
      qNumber: idx + 1,
      marks: 4
    }));

    const randomExam: MockExamPaper = {
      id: `random-exam-${Date.now()}`,
      examTitle: `Random Practice Exam (${selectedQuestions.length} Qs) from Uploaded PDFs`,
      subject: subjectFilter || "Full NTA NEET UG Syllabus",
      code: `RANDOM-PDF-${Date.now().toString().slice(-6)}`,
      durationMinutes: durationMinutes || 180,
      totalMarks: selectedQuestions.length * 4,
      instructions: [
        `Randomly synthesized test with ${selectedQuestions.length} questions extracted from your uploaded NEET PDF question papers.`,
        "Marking Scheme: +4 Marks for correct answer, -1 Mark for wrong option.",
        `Time Allocated: ${durationMinutes || 180} minutes.`
      ],
      questions: selectedQuestions,
      createdAt: new Date().toISOString(),
      isUserUploaded: true
    };

    return randomExam;
  };

  const updateSchedule = (newSchedule: StudyScheduleData) => {
    setSchedule(newSchedule);
  };

  const toggleScheduleTask = (dayIndex: number, sessionIndex: number) => {
    setSchedule((prev) => {
      const updatedDays = [...prev.days];
      const day = { ...updatedDays[dayIndex] };
      const sessions = [...day.sessions];
      const task = { ...sessions[sessionIndex] };
      task.completed = !task.completed;
      sessions[sessionIndex] = task;
      day.sessions = sessions;
      updatedDays[dayIndex] = day;

      if (task.completed) {
        recordQuestionSolved(5);
      }
      return { ...prev, days: updatedDays };
    });
  };

  const addStudent = (studentData: Omit<StudentRecord, 'id' | 'joinDate' | 'lastActive'>) => {
    const newStudent: StudentRecord = {
      ...studentData,
      id: `usr-student-${Date.now()}`,
      joinDate: 'Just Now',
      lastActive: 'Online Now',
    };
    setStudentsList((prev) => [newStudent, ...prev]);
    setCohortAnalytics((prev) => ({
      ...prev,
      totalStudents: prev.totalStudents + 1,
    }));
  };

  const deleteStudent = async (id: string, email?: string) => {
    recordDeletedStudent(id, email);

    setStudentsList((prev) => {
      const updated = prev.filter((s) => s.id !== id && (email ? s.email.toLowerCase() !== email.toLowerCase() : true));
      try {
        localStorage.setItem('neet_students', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    setCohortAnalytics((prev) => ({
      ...prev,
      totalStudents: Math.max(0, prev.totalStudents - 1),
    }));

    if (email) {
      try {
        const accounts = getStoredAccounts();
        if (accounts[email.toLowerCase()]) {
          delete accounts[email.toLowerCase()];
          localStorage.setItem('neet_registered_accounts', JSON.stringify(accounts));
        }
      } catch (e) {
        console.error('Error removing student from registered accounts', e);
      }
    }

    await deleteStudentFromFirestore(email, id);
  };

  const updateStudentRole = (id: string, newRole: UserRole) => {
    setStudentsList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, role: newRole } : s))
    );
  };

  const updateStudentStatus = (id: string, newStatus: 'Active' | 'Inactive' | 'Flagged') => {
    setStudentsList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        loginWithGoogle,
        logout,
        practiceSets,
        addPracticeSet,
        uploadedPdfs,
        addUploadedPdf,
        deleteUploadedPdf,
        customExamPapers,
        addCustomExamPaper,
        deleteCustomExamPaper,
        generateRandomExamFromStoredPdfs,
        schedule,
        updateSchedule,
        toggleScheduleTask,
        studentsList,
        addStudent,
        deleteStudent,
        updateStudentRole,
        updateStudentStatus,
        cohortAnalytics,
        activeView,
        setActiveView,
        examMakerTab,
        setExamMakerTab,
        openMistakeFolder,
        mistakeQuestions,
        saveMistakeQuestions,
        markMistakeQuestionMastered,
        removeMistakeQuestion,
        clearMasteredMistakes,
        selectedPracticeSet,
        setSelectedPracticeSet,
        recordQuestionSolved,
        clearAllTestData,
        studyTimeTodaySeconds: currentUser?.studyTimeTodaySeconds || 0,
        streakIncreasedToday: false,
        streakBanner,
        dismissStreakBanner,
        theme,
        toggleTheme,
        keepScreenAwake,
        toggleKeepScreenAwake,
        isScreenWakeLocked,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

