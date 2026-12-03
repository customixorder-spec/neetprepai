import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  deleteDoc,
  where,
} from 'firebase/firestore';
import { getDb, getFirebaseAuth, isFirebaseConfigured } from './firebase';
import { UserProfile, StudentRecord, MCQPracticeSet, UploadedPdfRecord, MockExamPaper } from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const auth = getFirebaseAuth();
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
      providerInfo:
        auth?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

function stripUndefined<T extends Record<string, any>>(obj: T): T {
  const cleaned: Record<string, any> = {};
  Object.keys(obj).forEach((key) => {
    if (obj[key] !== undefined) {
      cleaned[key] = obj[key];
    }
  });
  return cleaned as T;
}

/**
 * Saves a practice set under the specific user's Firestore collection.
 */
export async function savePracticeSetToFirestore(userId: string, practiceSet: MCQPracticeSet): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const safeUserId = sanitizeId(auth.currentUser.uid || userId);
  const docKey = sanitizeId(practiceSet.id || `set-${Date.now()}`);
  const userSetPath = `users/${safeUserId}/practiceSets/${docKey}`;
  const globalSetPath = `practice_sets/${docKey}`;

  const payload = stripUndefined({
    ...practiceSet,
    id: docKey,
    userId: safeUserId,
    userEmail: practiceSet.userEmail || auth.currentUser.email || '',
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'users', safeUserId, 'practiceSets', docKey), payload, { merge: true });
    await setDoc(doc(db, 'practice_sets', docKey), payload, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userSetPath} | ${globalSetPath}`);
  }
}

/**
 * Subscribes to practice sets for a specific user ID.
 */
export function subscribeToUserPracticeSets(
  userId: string,
  onUpdate: (sets: MCQPracticeSet[]) => void
): () => void {
  if (!isFirebaseConfigured) return () => {};
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return () => {};

  const safeUserId = sanitizeId(auth.currentUser.uid || userId);
  const pathForOnSnapshot = `users/${safeUserId}/practiceSets`;
  const setsCol = collection(db, 'users', safeUserId, 'practiceSets');
  const q = query(setsCol, where('userId', '==', safeUserId));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const sets: MCQPracticeSet[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        sets.push({
          id: docSnap.id,
          title: data.title || 'Practice Set',
          subject: data.subject || 'General',
          sourceType: data.sourceType || 'Generated',
          dateCreated: data.dateCreated || new Date().toLocaleDateString(),
          questions: data.questions || [],
          score: data.score,
          completed: data.completed,
          userId: data.userId || safeUserId,
          userEmail: data.userEmail,
        });
      });
      onUpdate(sets);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, pathForOnSnapshot);
    }
  );

  return unsubscribe;
}

/**
 * Saves an uploaded PDF record to Firestore.
 */
export async function saveUploadedPdfToFirestore(pdfData: UploadedPdfRecord): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const docKey = sanitizeId(pdfData.id || `pdf-${Date.now()}`);
  const pathForWrite = `uploaded_pdfs/${docKey}`;
  const payload = stripUndefined({
    ...pdfData,
    id: docKey,
    uploadedByUserId: sanitizeId(auth.currentUser.uid),
    uploadedByEmail: auth.currentUser.email || pdfData.uploadedByEmail,
    snippetPreview: (pdfData.snippetPreview || '').slice(0, 5000),
    createdAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'uploaded_pdfs', docKey), payload, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathForWrite);
  }
}

/**
 * Subscribes to uploaded PDFs scoped by role (owner sees all, student sees own).
 */
export function subscribeToUploadedPdfsFromFirestore(
  userId: string,
  isOwner: boolean,
  onUpdate: (pdfs: UploadedPdfRecord[]) => void
): () => void {
  if (!isFirebaseConfigured) return () => {};
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return () => {};

  const safeUserId = sanitizeId(auth.currentUser.uid || userId);
  const pathForOnSnapshot = 'uploaded_pdfs';
  const pdfsCol = collection(db, pathForOnSnapshot);
  const q = isOwner ? query(pdfsCol) : query(pdfsCol, where('uploadedByUserId', '==', safeUserId));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const pdfs: UploadedPdfRecord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        pdfs.push({
          id: docSnap.id,
          fileName: data.fileName || 'Document.pdf',
          fileSize: data.fileSize || '1.2 MB',
          uploadedByUserId: data.uploadedByUserId || safeUserId,
          uploadedByName: data.uploadedByName || 'Student',
          uploadedByEmail: data.uploadedByEmail || '',
          uploadedAt: data.uploadedAt || new Date().toLocaleString(),
          subject: data.subject || 'General',
          selectedChapters: data.selectedChapters || [],
          numQuestionsExtracted: data.numQuestionsExtracted || 0,
          snippetPreview: data.snippetPreview || '',
          status: data.status || 'Extracted',
          fullExamData: data.fullExamData,
        });
      });
      pdfs.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
      onUpdate(pdfs);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, pathForOnSnapshot);
    }
  );

  return unsubscribe;
}

/**
 * Deletes an uploaded PDF record from Firestore.
 */
export async function deleteUploadedPdfFromFirestore(pdfId: string): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const docKey = sanitizeId(pdfId);
  const pathForDelete = `uploaded_pdfs/${docKey}`;
  try {
    await deleteDoc(doc(db, 'uploaded_pdfs', docKey));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

/**
 * Saves or updates a user profile in Firestore under the 'users' collection (keyed by UID).
 */
export async function saveUserProfileToFirestore(profile: UserProfile): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const safeUid = sanitizeId(auth.currentUser.uid || profile.id);
  const userPath = `users/${safeUid}`;
  const studentPath = `students/${safeUid}`;

  const userPayload = stripUndefined({
    id: safeUid,
    name: (profile.name || 'NEET Aspirant').slice(0, 200),
    email: auth.currentUser.email || profile.email.toLowerCase(),
    role: profile.role,
    avatar: (profile.avatar || '').slice(0, 1000),
    enrolledSubjects: (profile.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology']).slice(0, 20),
    targetExams: (profile.targetExams || []).slice(0, 20),
    studyStreak: profile.studyStreak ?? 0,
    overallAccuracy: profile.overallAccuracy ?? 0,
    totalQuestionsSolved: profile.totalQuestionsSolved ?? 0,
    studyHoursThisWeek: profile.studyHoursThisWeek ?? 0,
    studyTimeTodaySeconds: profile.studyTimeTodaySeconds ?? 0,
    lastStreakDate: profile.lastStreakDate ?? null,
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'users', safeUid), userPayload, { merge: true });

    if (profile.role === 'student') {
      const studentPayload = stripUndefined({
        id: safeUid,
        name: userPayload.name,
        email: userPayload.email,
        role: 'student',
        enrolledSubjects: userPayload.enrolledSubjects,
        status: 'Active',
        accuracyRate: profile.overallAccuracy ?? 0,
        testsCompleted: profile.totalQuestionsSolved || 0,
        joinDate: 'Recent',
        lastActive: 'Just Now',
        updatedAt: serverTimestamp(),
      });
      await setDoc(doc(db, 'students', safeUid), studentPayload, { merge: true });
    }

    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userPath} | ${studentPath}`);
  }
}

/**
 * Fetches a user profile from Firestore by UID or email.
 */
export async function fetchUserProfileFromFirestore(email: string, uid?: string): Promise<UserProfile | null> {
  if (!isFirebaseConfigured) return null;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return null;

  const cleanEmail = email.trim().toLowerCase();
  const targetUid = sanitizeId(uid || auth.currentUser.uid);

  try {
    const snap = await getDoc(doc(db, 'users', targetUid));

    if (snap.exists()) {
      const data = snap.data();
      const userRole = data.role || (cleanEmail === 'vaibhavvarshney.in@gmail.com' ? 'owner' : 'student');
      return {
        id: data.id || snap.id,
        name: data.name || cleanEmail.split('@')[0] || 'NEET Aspirant',
        email: data.email || cleanEmail,
        role: userRole,
        avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`,
        enrolledSubjects: data.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
        targetExams: data.targetExams || [{ name: 'NEET UG Official Entrance Exam', date: 'May 03', daysLeft: 42 }],
        studyStreak: data.studyStreak || 0,
        overallAccuracy: data.overallAccuracy ?? 0,
        totalQuestionsSolved: data.totalQuestionsSolved || 0,
        studyHoursThisWeek: data.studyHoursThisWeek || 0,
        studyTimeTodaySeconds: data.studyTimeTodaySeconds || 0,
        lastStreakDate: data.lastStreakDate || undefined,
      };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${targetUid}`);
  }
}

/**
 * Sets up a realtime snapshot listener for the 'students' collection (owner only).
 */
export function subscribeToStudentsFromFirestore(
  onUpdate: (students: StudentRecord[]) => void
): () => void {
  if (!isFirebaseConfigured) return () => {};
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return () => {};

  const pathForOnSnapshot = 'students';
  const studentsCol = collection(db, pathForOnSnapshot);
  const q = query(studentsCol);

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const students: StudentRecord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        students.push({
          id: data.id || docSnap.id,
          name: data.name || 'Student',
          email: data.email || '',
          role: data.role || 'student',
          enrolledSubjects: data.enrolledSubjects || ['NEET Physics', 'NEET Chemistry', 'NEET Botany', 'NEET Zoology'],
          status: data.status || 'Active',
          accuracyRate: data.accuracyRate ?? 0,
          testsCompleted: data.testsCompleted ?? 0,
          joinDate: data.joinDate || 'Recently Registered',
          lastActive: data.lastActive || 'Online Now',
        });
      });
      onUpdate(students);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, pathForOnSnapshot);
    }
  );

  return unsubscribe;
}

/**
 * Deletes a student record and associated user profile from Firestore.
 */
export async function deleteStudentFromFirestore(email?: string, id?: string): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const safeId = id ? sanitizeId(id) : '';
  const pathForDelete = safeId ? `students/${safeId}` : 'students';

  try {
    if (safeId) {
      await deleteDoc(doc(db, 'students', safeId));
      await deleteDoc(doc(db, 'users', safeId));
    } else if (email) {
      const q = query(collection(db, 'students'), where('email', '==', email.toLowerCase().trim()));
      const snap = await getDocs(q);
      for (const docSnap of snap.docs) {
        await deleteDoc(docSnap.ref);
      }
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

/**
 * Saves an extracted / custom NEET exam paper to Firestore.
 */
export async function saveCustomExamPaperToFirestore(
  paper: MockExamPaper,
  userId?: string,
  userEmail?: string
): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const safeUserId = sanitizeId(auth.currentUser.uid || userId || '');
  const docKey = sanitizeId(paper.code || paper.id || `exam-${Date.now()}`);
  const globalPaperPath = `custom_exam_papers/${docKey}`;

  const payload = stripUndefined({
    ...paper,
    id: docKey,
    code: paper.code || docKey,
    userId: safeUserId,
    uploadedByEmail: auth.currentUser.email || userEmail || paper.uploadedByEmail || '',
    updatedAt: serverTimestamp(),
    createdAt: paper.createdAt || new Date().toISOString(),
  });

  try {
    await setDoc(doc(db, 'custom_exam_papers', docKey), payload, { merge: true });
    await setDoc(doc(db, 'users', safeUserId, 'customExams', docKey), payload, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, globalPaperPath);
  }
}

/**
 * Subscribes to custom exam papers scoped by role.
 */
export function subscribeToCustomExamPapers(
  userId: string,
  isOwner: boolean,
  onUpdate: (papers: MockExamPaper[]) => void
): () => void {
  if (!isFirebaseConfigured) return () => {};
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return () => {};

  const safeUserId = sanitizeId(auth.currentUser.uid || userId);
  const pathForOnSnapshot = 'custom_exam_papers';
  const papersCol = collection(db, pathForOnSnapshot);
  const q = isOwner ? query(papersCol) : query(papersCol, where('userId', '==', safeUserId));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const papers: MockExamPaper[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        papers.push({
          id: docSnap.id,
          examTitle: data.examTitle || 'Extracted NEET Mock Exam',
          subject: data.subject || 'Full NTA NEET UG Syllabus',
          code: data.code || docSnap.id,
          durationMinutes: data.durationMinutes || 180,
          totalMarks: data.totalMarks || (data.questions ? data.questions.length * 4 : 720),
          instructions: data.instructions || [
            'This test contains extracted NEET questions (+4 / -1 Marking).',
            'Total duration is 180 minutes.',
          ],
          questions: data.questions || [],
          createdAt: data.createdAt || '',
          uploadedByEmail: data.uploadedByEmail || '',
          sourcePdfName: data.sourcePdfName || '',
          isUserUploaded: true,
        });
      });
      papers.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
      onUpdate(papers);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, pathForOnSnapshot);
    }
  );

  return unsubscribe;
}

/**
 * Deletes a custom exam paper from Firestore (owner-only enforced by rules).
 */
export async function deleteCustomExamPaperFromFirestore(paperCodeOrId: string, userId?: string): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const docKey = sanitizeId(paperCodeOrId);
  const safeUserId = sanitizeId(auth.currentUser.uid || userId || '');
  const pathForDelete = `custom_exam_papers/${docKey}`;

  try {
    const paperRef = doc(db, 'custom_exam_papers', docKey);
    const existingSnap = await getDoc(paperRef).catch(() => null);
    const uploaderUid = existingSnap?.exists() ? sanitizeId(String(existingSnap.data()?.userId || '')) : '';

    await deleteDoc(paperRef);
    if (uploaderUid) {
      await deleteDoc(doc(db, 'users', uploaderUid, 'customExams', docKey)).catch(() => {});
    }
    if (safeUserId && safeUserId !== uploaderUid) {
      await deleteDoc(doc(db, 'users', safeUserId, 'customExams', docKey)).catch(() => {});
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

/**
 * Records deleted exam paper identifiers globally so all users lose access to exams deleted by the owner.
 */
export async function recordGlobalDeletedExamPaper(keys: string[]): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const registryPath = 'app_config/deleted_exam_papers';
  const registryRef = doc(db, 'app_config', 'deleted_exam_papers');
  const safeUid = sanitizeId(auth.currentUser.uid);

  const normalizedIncoming: string[] = [];
  keys.forEach((raw) => {
    const trimmed = String(raw || '').trim().slice(0, 128);
    if (trimmed) {
      normalizedIncoming.push(trimmed);
      const sanitized = sanitizeId(trimmed);
      if (sanitized && sanitized !== trimmed) {
        normalizedIncoming.push(sanitized);
      }
    }
  });

  if (normalizedIncoming.length === 0) return true;

  try {
    const existingSnap = await getDoc(registryRef).catch(() => null);
    const existingKeys: string[] =
      existingSnap?.exists() && Array.isArray(existingSnap.data()?.deletedKeys)
        ? existingSnap.data()!.deletedKeys.filter((k: unknown) => typeof k === 'string' && k.length > 0 && k.length <= 128)
        : [];

    const mergedKeys = Array.from(new Set([...existingKeys, ...normalizedIncoming])).slice(-500);

    await setDoc(registryRef, {
      id: 'deleted_exam_papers',
      deletedKeys: mergedKeys,
      updatedByUid: safeUid,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, registryPath);
  }
}

/**
 * Removes keys from the global deleted exam registry if the owner re-adds a paper with the same code/id.
 */
export async function removeGlobalDeletedExamPaperKeys(keys: string[]): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return false;

  const registryPath = 'app_config/deleted_exam_papers';
  const registryRef = doc(db, 'app_config', 'deleted_exam_papers');
  const safeUid = sanitizeId(auth.currentUser.uid);

  const toRemove = new Set<string>();
  keys.forEach((raw) => {
    const trimmed = String(raw || '').trim();
    if (trimmed) {
      toRemove.add(trimmed);
      toRemove.add(sanitizeId(trimmed));
    }
  });
  if (toRemove.size === 0) return true;

  try {
    const existingSnap = await getDoc(registryRef).catch(() => null);
    if (!existingSnap?.exists()) return true;
    const existingKeys: string[] = Array.isArray(existingSnap.data()?.deletedKeys)
      ? existingSnap.data()!.deletedKeys
      : [];
    const filtered = existingKeys.filter((k) => typeof k === 'string' && !toRemove.has(k));
    if (filtered.length === existingKeys.length) return true;

    await setDoc(registryRef, {
      id: 'deleted_exam_papers',
      deletedKeys: filtered,
      updatedByUid: safeUid,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, registryPath);
  }
}

/**
 * Subscribes to the owner-managed global deleted exam paper registry for all signed-in users.
 */
export function subscribeToDeletedExamPapers(
  onUpdate: (deletedKeys: string[]) => void
): () => void {
  if (!isFirebaseConfigured) return () => {};
  const db = getDb();
  const auth = getFirebaseAuth();
  if (!db || !auth?.currentUser) return () => {};

  const registryPath = 'app_config/deleted_exam_papers';
  const registryRef = doc(db, 'app_config', 'deleted_exam_papers');

  const unsubscribe = onSnapshot(
    registryRef,
    (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const keys = Array.isArray(data?.deletedKeys)
          ? data.deletedKeys.filter((k: unknown): k is string => typeof k === 'string' && k.length > 0)
          : [];
        onUpdate(keys);
      } else {
        onUpdate([]);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, registryPath);
    }
  );

  return unsubscribe;
}
