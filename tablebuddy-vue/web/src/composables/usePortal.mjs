import {ref} from 'vue';

export const ONBOARDED_KEY = 'tablebuddy-onboarded-v1';
export const AUTH_KEY = 'tablebuddy-host-auth-v1';

export function usePortal({language, t, storage}) {
  let localOnboarded = false;
  let initialUser = null;
  let storageBlocked = false;
  try {
    storage ??= globalThis.localStorage;
    localOnboarded = storage?.getItem(ONBOARDED_KEY) === '1';
    const rawUser = JSON.parse(storage?.getItem(AUTH_KEY) || 'null');
    if (rawUser && typeof rawUser.username === 'string' && rawUser.username.trim()) {
      initialUser = {username: rawUser.username.trim(), badge: String(rawUser.badge || ''), token: String(rawUser.token || '')};
    }
  } catch {
    storageBlocked = true;
  }

  const stage = ref(localOnboarded ? 'lobby' : 'intro');
  const user = ref(initialUser);
  const authBusy = ref(false);
  const authNotice = ref('');
  const authError = ref('');

  function syncFromStatus(status) {
    if (status?.user?.username) {
      user.value = {...user.value, username: status.user.username, badge: status.user.badge || user.value?.badge || ''};
    }
    if (!localOnboarded && storageBlocked && status?.isNewVisitor === false && stage.value === 'intro') {
      stage.value = 'lobby';
    }
  }

  function enterLobby() {
    stage.value = 'lobby';
    localOnboarded = true;
    try { storage?.setItem(ONBOARDED_KEY, '1'); } catch {}
    fetch('/api/visitor/seen', {method: 'POST'}).catch(() => {});
  }

  function openIntro() {
    authNotice.value = '';
    authError.value = '';
    stage.value = 'intro';
  }

  function enterWorkspace() {
    if (stage.value === 'intro') enterLobby();
    stage.value = 'workspace';
  }

  function backToLobby() {
    stage.value = 'lobby';
  }

  async function login({username, passcode, badge}) {
    if (authBusy.value) return false;
    authError.value = '';
    authNotice.value = '';
    const cleanName = String(username || '').trim();
    const cleanPass = String(passcode || '').trim();
    const cleanBadge = String(badge || '').trim().slice(0, 24);
    if (cleanName.length < 2 || cleanName.length > 20) {
      authError.value = language.value === 'en' ? 'Nickname must be 2–20 characters.' : '桌长昵称需为2至20个字符。';
      return false;
    }
    if (cleanPass.length < 4 || cleanPass.length > 32) {
      authError.value = language.value === 'en' ? 'Passcode must be 4–32 characters.' : '通行口令需为4至32位。';
      return false;
    }
    authBusy.value = true;
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept-Language': language.value},
        body: JSON.stringify({username: cleanName, passcode: cleanPass, badge: cleanBadge}),
      });
      const data = await response.json();
      if (!response.ok) {
        authError.value = data.error || t('operationFailed');
        return false;
      }
      user.value = {username: data.username, badge: data.badge || '', token: data.token || ''};
      try { storage?.setItem(AUTH_KEY, JSON.stringify(user.value)); } catch {}
      authNotice.value = t(data.created ? 'authCreated' : 'authLoggedIn');
      return true;
    } catch {
      user.value = {username: cleanName, badge: cleanBadge, token: 'local'};
      try { storage?.setItem(AUTH_KEY, JSON.stringify(user.value)); } catch {}
      authNotice.value = t('authLocalFallback');
      return true;
    } finally {
      authBusy.value = false;
    }
  }

  function logout() {
    user.value = null;
    authNotice.value = '';
    authError.value = '';
    try { storage?.removeItem(AUTH_KEY); } catch {}
  }

  return {
    stage,
    user,
    authBusy,
    authNotice,
    authError,
    syncFromStatus,
    enterLobby,
    openIntro,
    enterWorkspace,
    backToLobby,
    login,
    logout,
  };
}
