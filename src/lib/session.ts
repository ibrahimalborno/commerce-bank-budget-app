import { jwtDecode } from "jwt-decode";

export interface SessionUser {
  email?: string;
  user_id?: string;
  full_name?: string;
  exp?: number; // Seconds
}

/** Keeps the session across browser restarts only when `remember` is true. */
export function saveSession(token: string, remember: boolean) {
  signOut();
  const store = remember ? localStorage : sessionStorage;
  store.setItem("jwtToken", token);
}

/** Swaps in a newer token, and keeps it for as long as the old one. */
export const refreshSession = (token: string) =>
  saveSession(token, localStorage.getItem("jwtToken") !== null);

export const getToken = () =>
  localStorage.getItem("jwtToken") ?? sessionStorage.getItem("jwtToken");

/** The signed-in person, or null for a visitor or an expired session. */
export function getUser(): SessionUser | null {
  try {
    const token = getToken();
    if (!token) return null;
    const user = jwtDecode<SessionUser>(token);
    return user.exp && user.exp * 1000 < Date.now() ? null : user;
  } catch {
    return null;
  }
}

export function signOut() {
  for (const store of [localStorage, sessionStorage]) {
    store.removeItem("jwtToken");
    store.removeItem("user"); // Left over from earlier versions
  }
}
