// ===== CK Finance Auth Helper =====

function getToken() { return localStorage.getItem('ck_token'); }
function getUser() { return JSON.parse(localStorage.getItem('ck_user') || 'null'); }

function logout() {
  localStorage.removeItem('ck_token');
  localStorage.removeItem('ck_user');
  // Navigate up to root if in subfolder
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  const prefix = depth > 1 ? '../'.repeat(depth - 1) : '';
  window.location.href = prefix + 'login.html';
}

function requireAuth(role) {
  const token = getToken();
  const user = getUser();
  if (!token || !user) {
    window.location.href = '../login.html';
    return;
  }
  if (role && user.role !== role) {
    window.location.href = '../login.html';
  }
}

async function apiGet(url) {
  const res = await fetch(url, {
    headers: { 'Authorization': 'Bearer ' + getToken() }
  });
  if (res.status === 401 || res.status === 403) { logout(); throw new Error('Unauthorized'); }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}

async function apiPost(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + getToken() },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}

async function apiPut(url, body) {
  const res = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + getToken() },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}
