// Run Cake Run - Main App Logic
// Designed by Eva, 25 Nov 2019. Built with love.

let navigationHistory = [];
let currentScreen = 'landing';

function navigate(screen, param) {
  navigationHistory.push({ screen: currentScreen, param: null });
  currentScreen = screen;
  render(screen, param);
}

function goBack() {
  const prev = navigationHistory.pop();
  if (prev) {
    currentScreen = prev.screen;
    render(prev.screen, prev.param);
  } else {
    navigate('landing');
  }
}

function render(screen, param) {
  const app = document.getElementById('app');
  let html = '';

  switch (screen) {
    case 'landing': html = renderLanding(); break;
    case 'login': html = renderLogin(); break;
    case 'register': html = renderRegister(); break;
    case 'profile': html = renderProfile(); break;
    case 'bake': html = renderBake(); break;
    case 'cake': html = renderCake(); break;
    case 'message': html = renderMessage(param); break;
    case 'friends': html = renderFriends(); break;
    case 'map': html = renderMap(); break;
    case 'buyextra': html = renderBuyExtra(); break;
    case 'options': html = renderOptions(); break;
    default: html = renderLanding();
  }

  app.innerHTML = html;
  app.scrollTop = 0;

  // Trigger entrance animation
  const screenEl = app.querySelector('.screen');
  if (screenEl) {
    screenEl.classList.add('screen-enter');
    requestAnimationFrame(() => screenEl.classList.add('screen-enter-active'));
  }
}

// Auth
function loginAs(userId) {
  Storage.setCurrentUser(userId);
  const user = Storage.getCurrentUser();
  showToast(`Welcome, ${user.name}! 🍰`);
  navigationHistory = [];
  navigate('profile');
}

function logout() {
  Storage.logout();
  navigationHistory = [];
  navigate('landing');
  showToast('Logged out! See you soon 👋');
}

function mockRegister(platform) {
  showToast(`${platform} registration coming soon! For now, just tap Login 😊`);
}

// Filtering
function filterBakeList(query) {
  const items = document.querySelectorAll('#bakeList .cake-item');
  items.forEach(item => {
    const name = item.getAttribute('data-name');
    item.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
  });
}

function filterCakeList(query) {
  const items = document.querySelectorAll('#cakeOfferList .cake-item');
  items.forEach(item => {
    const name = item.getAttribute('data-name');
    item.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
  });
}

function filterShopList(query) {
  const items = document.querySelectorAll('#shopList .shop-item');
  items.forEach(item => {
    const name = item.getAttribute('data-name');
    item.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
  });
}

// Actions
function submitCakeRequest() {
  const input = document.getElementById('cakeRequestInput');
  if (input && input.value.trim()) {
    showToast(`Cake request posted: "${input.value}" 🎂`);
    input.value = '';
  } else {
    showToast('Write what cake you need!');
  }
}

function sendMessage(targetId) {
  const input = document.getElementById('messageInput');
  if (input && input.value.trim()) {
    const user = Storage.getCurrentUser();
    const target = USERS.find(u => u.id === targetId);
    // Add message to the list visually
    const list = document.querySelector('.message-list');
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble message-mine message-new';
    bubble.innerHTML = `
      <div class="message-text">${input.value}</div>
      <div class="message-time">${user.name} · now</div>
    `;
    list.appendChild(bubble);
    input.value = '';
    list.scrollTop = list.scrollHeight;
    showToast('Message sent! 💌');
  }
}

function toggleOption(option, value) {
  const options = Storage.getOptions();
  options[option] = value;
  Storage.setOptions(options);
  showToast(`${option.charAt(0).toUpperCase() + option.slice(1)} ${value ? 'on' : 'off'}`);
}

// Toast notifications
function showToast(message) {
  // Remove any existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('toast-show'));

  setTimeout(() => {
    toast.classList.remove('toast-show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is already logged in
  const user = Storage.getCurrentUser();
  if (user) {
    navigate('profile');
  } else {
    render('landing');
  }
});
