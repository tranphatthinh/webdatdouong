// Kiểm tra đăng nhập
function checkAuth() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (token && user.id) {
    const authLink = document.getElementById('authLink');
    if (authLink) {
      authLink.textContent = user.name;
      authLink.href = '#';
      authLink.onclick = logout;
    }
    return { token, user };
  }
  return null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login.html';
}

function requireAuth() {
  const auth = checkAuth();
  if (!auth) {
    alert('Vui lòng đăng nhập');
    window.location.href = '/login.html';
    return null;
  }
  return auth;
}

function requireAdmin() {
  const auth = requireAuth();
  if (!auth) return null;
  if (auth.user.role !== 'admin') {
    alert('Chỉ admin mới có quyền truy cập');
    window.location.href = '/index.html';
    return null;
  }
  return auth;
}

// API helper
async function apiCall(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(url, {
    ...options,
    headers
  });
  
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
    throw new Error('Unauthorized');
  }
  
  return response;
}

// Update cart count
function updateCartCount() {
  const auth = checkAuth();
  if (!auth) return;
  
  apiCall('/api/cart')
    .then(res => res.json())
    .then(cart => {
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      const cartCount = document.getElementById('cartCount');
      if (cartCount) cartCount.textContent = count;
    })
    .catch(() => {});
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  updateCartCount();
});
