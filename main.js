// frontend/js/main.js

// Utility function to check authentication
function checkAuth() {
  const userId = localStorage.getItem('userId');
  const username = localStorage.getItem('username');
  
  if (!userId || !username) {
    window.location.href = 'login.html';
    return false;
  }
  
  return true;
}

// Format duration from seconds to mm:ss
function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Show notification
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `message ${type}`;
  notification.textContent = message;
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.right = '20px';
  notification.style.zIndex = '9999';
  notification.style.minWidth = '300px';
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// API helper functions
const API = {
  async get(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error('API request failed');
    return response.json();
  },
  
  async post(url, data) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return { ok: response.ok, data: await response.json() };
  },
  
  async delete(url) {
    const response = await fetch(url, { method: 'DELETE' });
    return { ok: response.ok, data: await response.json() };
  }
};