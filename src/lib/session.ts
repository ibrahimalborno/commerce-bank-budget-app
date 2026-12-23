import { jwtDecode } from "jwt-decode";
import AxiosAPI from "../AxiosAPI";

export interface SessionUser {
  email?: string;
  user_id?: string;
  username?: string;
  full_name?: string;
}

/** Keeps the session across browser restarts only when `remember` is true. */
export function saveSession(token: string, remember: boolean) {
  const store = remember ? localStorage : sessionStorage;
  store.setItem("jwtToken", token);
  store.setItem("user", JSON.stringify(jwtDecode<SessionUser>(token)));
  AxiosAPI.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export function getUser(): SessionUser | null {
  const stored = localStorage.getItem("user") || sessionStorage.getItem("user");
  if (!stored) return null;
  try {
    return JSON.parse(stored) as SessionUser;
  } catch {
    return null;
  }
}

export function signOut() {
  for (const store of [localStorage, sessionStorage]) {
    store.removeItem("jwtToken");
    store.removeItem("user");
  }
  delete AxiosAPI.defaults.headers.common["Authorization"];
}
