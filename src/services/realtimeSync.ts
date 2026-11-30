import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, Database, Unsubscribe } from 'firebase/database';
import { ProblemId } from '../types';

export interface ProblemPayload {
  code: string;
  updatedBy: string;
  updatedAt: number;
}

class RealtimeSyncService {
  private app: FirebaseApp | null = null;
  private db: Database | null = null;
  private clientId: string;
  public isEnabled: boolean = false;
  private debounceTimers: Map<string, any> = new Map();
  private unsubscribeListener: Unsubscribe | null = null;
  private lastPushedCode: Map<string, string> = new Map();

  constructor() {
    this.clientId = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `client_${Math.random().toString(36).substring(2, 9)}_${Date.now()}`;

    this.init();
  }

  public getRoomId(): string {
    if (typeof window === 'undefined') return 'shared-default';
    try {
      const params = new URLSearchParams(window.location.search);
      const room = params.get('room');
      return (room && room.trim()) ? room.trim() : 'shared-default';
    } catch {
      return 'shared-default';
    }
  }

  public getClientId(): string {
    return this.clientId;
  }

  private init() {
    const dbUrl = import.meta.env.VITE_FIREBASE_DATABASE_URL;
    if (!dbUrl || dbUrl.trim() === '') {
      this.isEnabled = false;
      return;
    }

    try {
      const config = {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        databaseURL: dbUrl.trim(),
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
      };

      this.app = getApps().length === 0 ? initializeApp(config) : getApps()[0];
      this.db = getDatabase(this.app);
      this.isEnabled = true;
    } catch (err) {
      console.warn('Realtime sync silent fallback:', err);
      this.isEnabled = false;
    }
  }

  public subscribeToRoom(
    onRemoteUpdate: (problemId: ProblemId, code: string) => void
  ) {
    if (!this.isEnabled || !this.db) return;

    try {
      const roomId = this.getRoomId();
      const roomRef = ref(this.db, `rooms/${roomId}/problems`);

      this.unsubscribeListener = onValue(
        roomRef,
        (snapshot) => {
          if (!snapshot.exists()) return;
          const data = snapshot.val();
          if (!data || typeof data !== 'object') return;

          Object.entries(data).forEach(([pId, payload]) => {
            const item = payload as ProblemPayload;
            if (
              item &&
              item.updatedBy !== this.clientId &&
              typeof item.code === 'string'
            ) {
              this.lastPushedCode.set(pId, item.code);
              onRemoteUpdate(pId as ProblemId, item.code);
            }
          });
        },
        (error) => {
          console.warn('Realtime sync subscription note:', error.message);
        }
      );
    } catch (err) {
      console.warn('Realtime sync error:', err);
    }
  }

  public pushCode(problemId: ProblemId, code: string) {
    if (!this.isEnabled || !this.db) return;

    if (this.lastPushedCode.get(problemId) === code) return;

    const existingTimer = this.debounceTimers.get(problemId);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    const timer = setTimeout(() => {
      if (!this.db || !this.isEnabled) return;
      const roomId = this.getRoomId();
      const problemRef = ref(this.db, `rooms/${roomId}/problems/${problemId}`);

      const payload: ProblemPayload = {
        code,
        updatedBy: this.clientId,
        updatedAt: Date.now()
      };

      set(problemRef, payload).catch((err) => {
        console.warn('Realtime push note:', err.message);
      });
      this.lastPushedCode.set(problemId, code);
      this.debounceTimers.delete(problemId);
    }, 300);

    this.debounceTimers.set(problemId, timer);
  }

  public unsubscribe() {
    if (this.unsubscribeListener) {
      this.unsubscribeListener();
      this.unsubscribeListener = null;
    }
    this.debounceTimers.forEach((timer) => clearTimeout(timer));
    this.debounceTimers.clear();
  }
}

export const realtimeSync = new RealtimeSyncService();
