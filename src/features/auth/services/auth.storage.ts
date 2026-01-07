const KEY = "ob_auth";

export function setAuth(value: boolean) {
  if (value) localStorage.setItem(KEY, "1");
  else localStorage.removeItem(KEY);
}

export function isAuth(): boolean {
  return localStorage.getItem(KEY) === "1";
}

export function clearAuth() {
  localStorage.removeItem(KEY);
}
