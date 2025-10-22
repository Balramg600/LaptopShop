const KEY = "user3";
export type StoredUser = Record<string, any> | null;


function safeParse<T = any>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (err) {
    console.error("authService: failed to parse stored user JSON:", err);
    return null;
  }
}

export function saveUser(user: StoredUser): void {
  try {
    if (user === null) {
      localStorage.removeItem(KEY);
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(user));
  } catch (err) {
    console.error("authService: failed to save user to localStorage:", err);
  }
}

export function clearUser(): void {
  try {
    localStorage.removeItem(KEY);
  } catch (err) {
    console.error("authService: failed to remove user from localStorage:", err);
  }
}

export function getUser<T = Record<string, any>>(): T | null {
  try {
    const raw = localStorage.getItem(KEY);
    return safeParse<T>(raw);
  } catch (err) {
    console.error("authService: getUser error:", err);
    return null;
  }
}

export function isLoggedIn(): boolean {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch (err) {
    console.error("authService: isLoggedIn error:", err);
    return false;
  }
}

export default {
  saveUser,
  clearUser,
  getUser,
  isLoggedIn,
};