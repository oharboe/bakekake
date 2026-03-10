// Screen templates for Run Cake Run
// Each function returns HTML for a screen

function renderLanding() {
  return `
    <div class="screen landing-screen">
      <div class="landing-path"></div>
      <div class="landing-content">
        <div class="landing-title">
          <span class="title-run">RUN</span>
          <span class="title-cake">CAKE</span>
          <span class="title-run">RUN</span>
        </div>
        <div class="cake-mascot">
          <div class="mascot-body">
            <div class="mascot-top-layer"></div>
            <div class="mascot-mid-layer"></div>
            <div class="mascot-bot-layer"></div>
            <div class="mascot-face">
              <div class="mascot-eyes">
                <span class="mascot-eye"></span>
                <span class="mascot-eye"></span>
              </div>
            </div>
            <div class="mascot-legs">
              <span class="mascot-leg"></span>
              <span class="mascot-leg"></span>
            </div>
          </div>
        </div>
        <div class="landing-subtitle">sharing economy meets social media blogging</div>
        <div class="landing-buttons">
          <button class="btn btn-login" onclick="navigate('login')">Login</button>
          <button class="btn btn-register" onclick="navigate('register')">Register</button>
        </div>
        <button class="btn btn-options-small" onclick="navigate('options')">Options</button>
      </div>
      <div class="landing-credit">Designed by Eva, 25 Nov 2019 ✨</div>
    </div>
  `;
}

function renderLogin() {
  return `
    <div class="screen login-screen">
      <div class="polka-dots"></div>
      <div class="login-content">
        <h1>Login</h1>
        <p class="login-hint">Tap your name to log in:</p>
        <div class="user-select-list">
          ${USERS.map(u => `
            <button class="user-select-btn" onclick="loginAs('${u.id}')">
              <span class="user-avatar-big">${u.avatar}</span>
              <span class="user-name-big">${u.name}</span>
            </button>
          `).join('')}
        </div>
        <button class="btn btn-back" onclick="navigate('landing')">← Back</button>
      </div>
    </div>
  `;
}

function renderRegister() {
  return `
    <div class="screen register-screen">
      <div class="rain-lines"></div>
      <div class="register-content">
        <h1>Register</h1>
        <p class="register-hint">Sign up with:</p>
        <div class="social-buttons">
          <button class="btn btn-social btn-facebook" onclick="mockRegister('Facebook')">Facebook</button>
          <button class="btn btn-social btn-linkedin" onclick="mockRegister('LinkedIn')">LinkedIn</button>
          <button class="btn btn-social btn-instagram" onclick="mockRegister('Instagram')">Instagram</button>
          <button class="btn btn-social btn-viber" onclick="mockRegister('Viber')">Viber</button>
        </div>
        <button class="btn btn-back" onclick="navigate('landing')">← Back</button>
      </div>
    </div>
  `;
}

function renderProfile() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  return `
    <div class="screen profile-screen">
      ${renderTabs('profil')}
      <div class="profile-content">
        <div class="profile-card">
          <div class="profile-avatar">${user.avatar}</div>
          <div class="profile-info">
            <div class="profile-field"><strong>Name:</strong> ${user.name}</div>
            <div class="profile-field"><strong>Gmail:</strong> ${user.gmail}</div>
            <div class="profile-field"><strong>Address:</strong> ${user.address}</div>
            <div class="profile-field"><strong>Number:</strong> ${user.number}</div>
          </div>
        </div>
        <div class="profile-actions">
          <button class="btn btn-bake" onclick="navigate('bake')">Bake</button>
          <button class="btn btn-cake" onclick="navigate('cake')">Cake</button>
        </div>
        <button class="btn btn-logout" onclick="logout()">Log out</button>
      </div>
    </div>
  `;
}

function renderBake() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  return `
    <div class="screen bake-screen">
      ${renderTabs('profil')}
      <div class="sprinkles-border"></div>
      <div class="bake-content">
        <h1>Bake a Cake</h1>
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Search..." oninput="filterBakeList(this.value)">
        </div>
        <div class="cake-list" id="bakeList">
          ${CAKE_TYPES.map(c => {
            const baker = USERS.find(u => u.id === c.baker);
            return `
              <div class="cake-item" data-name="${c.name.toLowerCase()}">
                <div class="cake-item-info">
                  <strong>${c.name}</strong>
                  <span class="cake-desc">${c.description}</span>
                </div>
                <button class="btn btn-profil-small" onclick="navigate('message', '${c.baker}')">Profil</button>
              </div>
            `;
          }).join('')}
        </div>
        <div class="baking-tips">
          <h2>Baking tips</h2>
          ${BAKING_TIPS.map(t => {
            const tipper = USERS.find(u => u.id === t.user);
            return `
              <div class="tip-item">
                <span class="tip-avatar">${tipper.avatar}</span>
                <div class="tip-text">
                  <strong>${tipper.name}:</strong> ${t.tip}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <button class="btn btn-back" onclick="navigate('profile')">← Back</button>
      </div>
    </div>
  `;
}

function renderCake() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  return `
    <div class="screen cake-screen">
      ${renderTabs('profil')}
      <div class="triangles-border"></div>
      <div class="cake-content">
        <h1>Cake</h1>
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Search..." oninput="filterCakeList(this.value)">
        </div>
        <div class="cake-list" id="cakeOfferList">
          ${CAKE_OFFERS.map(o => {
            const baker = USERS.find(u => u.id === o.user);
            return `
              <div class="cake-item" data-name="${o.text.toLowerCase()}">
                <div class="cake-item-info">
                  <span class="cake-offer-avatar">${baker.avatar}</span>
                  <span>${o.text}</span>
                </div>
                <button class="btn btn-profil-small" onclick="navigate('message', '${o.user}')">Profil</button>
              </div>
            `;
          }).join('')}
        </div>
        <div class="cake-request-form">
          <h2>Put out a cake you need</h2>
          <input type="text" placeholder="Your name" class="form-input" value="${user.name}" readonly>
          <input type="text" placeholder="What cake do you need?" class="form-input" id="cakeRequestInput">
          <button class="btn btn-ok" onclick="submitCakeRequest()">OK</button>
        </div>
        <button class="btn btn-back" onclick="navigate('profile')">← Back</button>
      </div>
    </div>
  `;
}

function renderMessage(targetUserId) {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();
  const target = USERS.find(u => u.id === targetUserId) || USERS[0];

  const relevantMessages = MESSAGES.filter(
    m => (m.from === user.id && m.to === target.id) ||
         (m.from === target.id && m.to === user.id)
  );

  return `
    <div class="screen message-screen">
      <div class="message-header">
        <button class="btn btn-back-small" onclick="goBack()">←</button>
        <span class="message-target">${target.avatar} Profil to ${target.name}</span>
      </div>
      <div class="message-list">
        ${relevantMessages.length > 0 ? relevantMessages.map(m => {
          const sender = USERS.find(u => u.id === m.from);
          const isMe = m.from === user.id;
          return `
            <div class="message-bubble ${isMe ? 'message-mine' : 'message-theirs'}">
              <div class="message-text">${m.text}</div>
              <div class="message-time">${sender.name} · ${m.time}</div>
            </div>
          `;
        }).join('') : `
          <div class="message-bubble message-theirs">
            <div class="message-text">Hi ${user.name}! Want to talk about cakes? 🍰</div>
            <div class="message-time">${target.name} · now</div>
          </div>
        `}
      </div>
      <div class="message-input-area">
        <textarea placeholder="Your message" id="messageInput" rows="3"></textarea>
        <button class="btn btn-send" onclick="sendMessage('${target.id}')">Send</button>
      </div>
    </div>
  `;
}

function renderFriends() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  const friends = USERS.filter(u => user.friends.includes(u.id));
  const nonFriends = USERS.filter(u => u.id !== user.id && !user.friends.includes(u.id));

  return `
    <div class="screen friends-screen">
      ${renderTabs('friends')}
      <div class="friends-content">
        <div class="friends-split">
          <div class="friends-column">
            <h2>Add friends</h2>
            <div class="search-bar search-bar-small">
              <span class="search-icon">🔍</span>
              <input type="text" placeholder="Search...">
            </div>
            <div class="friends-list">
              ${nonFriends.length > 0 ? nonFriends.map(u => `
                <div class="friend-item">
                  <span>${u.avatar} ${u.name}</span>
                  <button class="btn btn-add-friend" onclick="showToast('Friend request sent to ${u.name}!')">+ Add</button>
                </div>
              `).join('') : '<p class="friends-empty">Everyone is already your friend! 🎉</p>'}
            </div>
          </div>
          <div class="friends-divider"></div>
          <div class="friends-column">
            <h2>Friends</h2>
            <div class="search-bar search-bar-small">
              <span class="search-icon">🔍</span>
              <input type="text" placeholder="Search...">
            </div>
            <div class="friends-list">
              ${friends.map(u => `
                <div class="friend-item">
                  <span>${u.avatar} ${u.name}</span>
                  <button class="btn btn-profil-small" onclick="navigate('message', '${u.id}')">Message</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMap() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  return `
    <div class="screen map-screen">
      ${renderTabs('map')}
      <div class="map-content">
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Search location...">
        </div>
        <div class="map-globe">
          <div class="globe">
            <div class="globe-land globe-land-1"></div>
            <div class="globe-land globe-land-2"></div>
            <div class="globe-land globe-land-3"></div>
          </div>
          <div class="map-pins">
            ${USERS.map((u, i) => `
              <div class="map-pin" style="--pin-x: ${30 + i * 25}%; --pin-y: ${35 + (i % 2) * 20}%;"
                   onclick="showToast('${u.name} is here! 📍')">
                <span class="pin-avatar">${u.avatar}</span>
                <span class="pin-name">${u.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBuyExtra() {
  const user = Storage.getCurrentUser();
  if (!user) return renderLogin();

  return `
    <div class="screen shop-screen">
      ${renderTabs('buyextra')}
      <div class="shop-content">
        <div class="search-bar">
          <span class="search-icon">🔍</span>
          <input type="text" placeholder="Search..." oninput="filterShopList(this.value)">
        </div>
        <div class="shop-list" id="shopList">
          ${SHOP_ITEMS.map(item => `
            <div class="shop-item" data-name="${item.name.toLowerCase()}">
              <span class="shop-item-icon">${item.icon}</span>
              <span class="shop-item-name">${item.name}</span>
              <span class="shop-item-price">${item.price}</span>
              <button class="btn btn-buy" onclick="showToast('${item.name} added to cart! 🛒')">🛍️</button>
            </div>
          `).join('')}
          <div class="shop-more" onclick="showToast('More items coming soon!')">
            <span>🛍️</span> More...
          </div>
        </div>
        <div class="shop-advertise">
          <h2>Advertise a baking thing</h2>
          <input type="text" placeholder="Name" class="form-input">
          <input type="text" placeholder="What it is" class="form-input">
          <button class="btn btn-ok" onclick="showToast('Ad posted! 📢')">OK</button>
        </div>
      </div>
    </div>
  `;
}

function renderOptions() {
  const options = Storage.getOptions();
  return `
    <div class="screen options-screen">
      <div class="options-content">
        <h1>Options</h1>
        <div class="options-list">
          <label class="option-item">
            <span>Sound</span>
            <input type="checkbox" ${options.sound ? 'checked' : ''} onchange="toggleOption('sound', this.checked)">
            <span class="checkbox-custom"></span>
          </label>
          <label class="option-item">
            <span>Music</span>
            <input type="checkbox" ${options.music ? 'checked' : ''} onchange="toggleOption('music', this.checked)">
            <span class="checkbox-custom"></span>
          </label>
        </div>
        <div class="options-cupcake">
          <div class="cupcake">
            <div class="cupcake-frosting"></div>
            <div class="cupcake-base"></div>
          </div>
        </div>
        <button class="btn btn-back" onclick="navigate(Storage.getCurrentUser() ? 'profile' : 'landing')">← Back</button>
      </div>
    </div>
  `;
}

// Shared tab bar
function renderTabs(active) {
  const tabs = [
    { id: 'profil', label: 'Profil', screen: 'profile' },
    { id: 'friends', label: 'Friends', screen: 'friends' },
    { id: 'map', label: 'Map', screen: 'map' },
    { id: 'buyextra', label: 'Buy extra', screen: 'buyextra' }
  ];
  return `
    <div class="tab-bar">
      ${tabs.map(t => `
        <button class="tab ${active === t.id ? 'tab-active' : ''}"
                onclick="navigate('${t.screen}')">${t.label}</button>
      `).join('')}
    </div>
  `;
}
