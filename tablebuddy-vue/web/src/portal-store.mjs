import {createHash, createHmac, randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';

const MAX_VISITORS = 512;
const MAX_USERS = 128;

export function createPortalStore({secret = randomBytes(32).toString('hex')} = {}) {
  // Bounded FIFO/LRU maps keep total memory under ~64 KB without external databases.
  const seenVisitors = new Map();
  const users = new Map();

  function hashIp(ip = '') {
    return createHash('sha256').update('tb-ip:' + String(ip)).digest('hex').slice(0, 20);
  }

  function isNewVisitor(ip) {
    const key = hashIp(ip);
    return !seenVisitors.has(key);
  }

  function markVisitorSeen(ip, now = Date.now()) {
    const key = hashIp(ip);
    if (seenVisitors.has(key)) seenVisitors.delete(key);
    seenVisitors.set(key, now);
    while (seenVisitors.size > MAX_VISITORS) {
      const oldest = seenVisitors.keys().next().value;
      seenVisitors.delete(oldest);
    }
    return {seen: true};
  }

  function signToken(username, badge) {
    const payload = Buffer.from(JSON.stringify({u: username, b: badge, exp: Date.now() + 7 * 86400_000})).toString('base64url');
    const sig = createHmac('sha256', secret).update(payload).digest('base64url');
    return `${payload}.${sig}`;
  }

  function verifyToken(token) {
    if (typeof token !== 'string' || !token.includes('.')) return null;
    const [payload, sig] = token.split('.');
    if (!payload || !sig) return null;
    const expected = createHmac('sha256', secret).update(payload).digest('base64url');
    const a = Buffer.from(sig), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    try {
      const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
      if (!data?.u || !Number.isFinite(data.exp) || data.exp < Date.now()) return null;
      return {username: data.u, badge: data.b || ''};
    } catch {
      return null;
    }
  }

  function authenticate({username, passcode, badge = ''}, en = false) {
    const cleanName = typeof username === 'string' ? username.trim() : '';
    const cleanPass = typeof passcode === 'string' ? passcode.trim() : '';
    const cleanBadge = typeof badge === 'string' ? badge.trim().slice(0, 24) : '';
    if (cleanName.length < 2 || cleanName.length > 20) {
      throw Object.assign(new Error(en ? 'Nickname must be 2–20 characters' : '桌长昵称需为2至20个字符'), {status: 400});
    }
    if (cleanPass.length < 4 || cleanPass.length > 32) {
      throw Object.assign(new Error(en ? 'Passcode must be 4–32 characters' : '通行口令需为4至32位'), {status: 400});
    }
    const key = cleanName.toLowerCase();
    const existing = users.get(key);
    if (!existing) {
      while (users.size >= MAX_USERS) {
        users.delete(users.keys().next().value);
      }
      const salt = randomBytes(12).toString('hex');
      const digest = scryptSync(cleanPass, salt, 32);
      users.set(key, {username: cleanName, badge: cleanBadge, salt, digest});
      return {created: true, username: cleanName, badge: cleanBadge, token: signToken(cleanName, cleanBadge)};
    }
    const candidate = scryptSync(cleanPass, existing.salt, 32);
    if (!timingSafeEqual(candidate, existing.digest)) {
      throw Object.assign(new Error(en ? 'Incorrect passcode for this nickname' : '该昵称已存在，通行口令不匹配'), {status: 401});
    }
    if (cleanBadge) existing.badge = cleanBadge;
    return {created: false, username: existing.username, badge: existing.badge, token: signToken(existing.username, existing.badge)};
  }

  return {
    isNewVisitor,
    markVisitorSeen,
    authenticate,
    verifyToken,
    stats: () => ({visitors: seenVisitors.size, users: users.size}),
  };
}
