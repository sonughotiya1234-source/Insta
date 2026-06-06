const STORAGE_KEYS = {
  users: 'photogram_demo_users',
  session: 'photogram_demo_session',
};

const demoUser = {
  fullName: 'Demo Creator',
  username: 'demo_creator',
  email: 'demo@photogram.local',
  password: 'demo1234',
  avatar: 'DC',
};

const posts = [
  {
    id: 1,
    user: 'urban.frames',
    location: 'Jaipur, India',
    avatar: 'UF',
    image: 'linear-gradient(135deg, rgba(252,175,69,.95), rgba(225,48,108,.92)), radial-gradient(circle at 25% 20%, #fff7 0 12%, transparent 13%), radial-gradient(circle at 75% 65%, #0004 0 16%, transparent 17%)',
    title: 'Golden hour street walk',
    likes: '12,840',
    comments: 284,
    saved: true,
  },
  {
    id: 2,
    user: 'pixel.rover',
    location: 'Manali, Himachal',
    avatar: 'PR',
    image: 'linear-gradient(160deg, rgba(64,93,230,.94), rgba(88,81,219,.86), rgba(131,58,180,.85)), radial-gradient(circle at 52% 32%, #fff8 0 10%, transparent 11%), linear-gradient(20deg, transparent 44%, #ffffff70 45% 49%, transparent 50%)',
    title: 'Mountain mood board',
    likes: '8,512',
    comments: 119,
    saved: false,
  },
  {
    id: 3,
    user: 'cafe.notes',
    location: 'Delhi NCR',
    avatar: 'CN',
    image: 'linear-gradient(145deg, rgba(247,119,55,.96), rgba(245,96,64,.84)), radial-gradient(circle at 64% 36%, #2a130d44 0 13%, transparent 14%), radial-gradient(circle at 35% 70%, #fff8 0 8%, transparent 9%)',
    title: 'Slow mornings, strong coffee',
    likes: '21,003',
    comments: 612,
    saved: true,
  },
];

const stories = [
  ['You', 'ME'],
  ['travel.diary', 'TD'],
  ['fit.daily', 'FD'],
  ['food.gallery', 'FG'],
  ['code.snap', 'CS'],
  ['music.vibes', 'MV'],
];

const suggestions = [
  ['design.feed', 'Followed by cafe.notes', 'DF'],
  ['night.frames', 'Popular near you', 'NF'],
  ['reel.cuts', 'New to PhotoGram', 'RC'],
];

const state = {
  users: getInitialUsers(),
  session: getInitialSession(),
  mode: 'login',
  message: '',
};

const root = document.querySelector('#root');

function getInitialUsers() {
  const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || 'null');
  return savedUsers?.length ? savedUsers : [demoUser];
}

function getInitialSession() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || 'null');
}

function persistUsers(nextUsers) {
  state.users = nextUsers;
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(nextUsers));
}

function persistSession(nextSession) {
  state.session = nextSession;
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(nextSession));
}

function initialsFromName(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function avatar(label) {
  return `<span class="avatar" aria-hidden="true">${escapeHtml(label)}</span>`;
}

function render() {
  const currentUser = state.users.find((user) => user.username === state.session?.username);
  root.innerHTML = currentUser ? renderHome(currentUser) : renderAuth();
  bindEvents();
}

function renderAuth() {
  const isSignup = state.mode === 'signup';
  return `
    <main class="auth-shell">
      <section class="phone-preview" aria-label="PhotoGram app preview">
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="mini-topbar"><span>PhotoGram</span><span>♡ ⌕</span></div>
          <div class="mini-stories">
            ${stories.slice(0, 4).map(([, label]) => `<div class="mini-story">${avatar(label)}</div>`).join('')}
          </div>
          <div class="mini-post">
            <div class="mini-post-art"></div>
            <div class="mini-actions">♡ ◇ ✈︎ ☆</div>
            <strong>demo_creator</strong> Safe demo login experience
          </div>
        </div>
      </section>
      <section class="auth-panel" aria-label="PhotoGram authentication">
        <div class="brand-card">
          <p class="safety-pill">Demo app • Not Instagram • Local-only data</p>
          <h1>PhotoGram</h1>
          <p class="tagline">Photos, reels-style cards aur social feed ka polished demo.</p>
          <form class="auth-form" data-auth-form>
            ${isSignup ? `
              <label>Full name<input autocomplete="name" name="fullName" placeholder="Aapka naam" /></label>
              <label>Username<input autocomplete="username" name="username" placeholder="new_creator" /></label>
            ` : ''}
            <label>Email ya username<input autocomplete="username" name="email" placeholder="demo@photogram.local" /></label>
            <label>Password<input autocomplete="${isSignup ? 'new-password' : 'current-password'}" name="password" placeholder="demo1234" type="password" /></label>
            ${state.message ? `<p class="form-message">${escapeHtml(state.message)}</p>` : ''}
            <button class="primary-button" type="submit">${isSignup ? 'Create demo account' : 'Log in'}</button>
          </form>
          <div class="divider"><span>OR</span></div>
          <button class="ghost-button" data-demo-fill type="button">Use demo credentials</button>
        </div>
        <div class="switch-card">
          ${isSignup ? 'Already have a demo account?' : "Don't have a demo account?"}
          <button data-switch-mode type="button">${isSignup ? 'Log in' : 'Sign up'}</button>
        </div>
      </section>
    </main>`;
}

function renderHome(user) {
  return `
    <main class="app-shell">
      <aside class="sidebar">
        <h1>PhotoGram</h1>
        <nav>
          ${['Home', 'Search', 'Explore', 'Reels', 'Messages', 'Notifications', 'Create', 'Profile']
            .map((item, index) => `<button class="${index === 0 ? 'active ' : ''}nav-item"><span>${['⌂', '⌕', '◇', '▶', '✉', '♡', '+', '◉'][index]}</span> ${item}</button>`)
            .join('')}
        </nav>
        <button class="logout-button" data-logout type="button">Log out</button>
      </aside>
      <section class="feed-column">
        <div class="demo-banner"><strong>Safe demo:</strong> Ye Instagram ka official clone nahi hai; login browser localStorage me demo ke liye save hota hai.</div>
        <section class="story-row" aria-label="Stories">
          ${stories.map(([label, image]) => `<article class="story-card">${avatar(image)}<span>${label}</span></article>`).join('')}
        </section>
        ${posts.map(renderPost).join('')}
      </section>
      <aside class="right-rail">
        <div class="profile-chip">${avatar(user.avatar)}<div><strong>${escapeHtml(user.username)}</strong><span>${escapeHtml(user.fullName)}</span></div></div>
        <div class="suggestion-card">
          <div class="suggestion-heading"><strong>Suggested for you</strong><button type="button">See all</button></div>
          ${suggestions.map(([name, reason, image]) => `<div class="suggestion">${avatar(image)}<div><strong>${name}</strong><span>${reason}</span></div><button type="button">Follow</button></div>`).join('')}
        </div>
      </aside>
    </main>`;
}

function renderPost(post) {
  return `
    <article class="post-card">
      <header class="post-header">${avatar(post.avatar)}<div><strong>${post.user}</strong><span>${post.location}</span></div><button type="button">•••</button></header>
      <button aria-label="Open ${escapeHtml(post.title)}" class="post-art" data-open-post="${post.id}" style="background: ${post.image}" type="button"></button>
      <footer class="post-footer">
        <div class="action-row"><span>♡</span><span>💬</span><span>✈︎</span><span class="save">${post.saved ? '★' : '☆'}</span></div>
        <strong>${post.likes} likes</strong>
        <p><b>${post.user}</b> ${post.title}</p>
        <button class="muted-button" data-open-post="${post.id}" type="button">View all ${post.comments} comments</button>
      </footer>
    </article>`;
}

function bindEvents() {
  document.querySelector('[data-auth-form]')?.addEventListener('submit', handleAuthSubmit);
  document.querySelector('[data-switch-mode]')?.addEventListener('click', () => {
    state.mode = state.mode === 'login' ? 'signup' : 'login';
    state.message = '';
    render();
  });
  document.querySelector('[data-demo-fill]')?.addEventListener('click', () => {
    document.querySelector('input[name="email"]').value = demoUser.email;
    document.querySelector('input[name="password"]').value = demoUser.password;
    state.message = 'Demo credentials fill ho gaye. Ab Log in dabayein.';
    render();
    document.querySelector('input[name="email"]').value = demoUser.email;
    document.querySelector('input[name="password"]').value = demoUser.password;
  });
  document.querySelector('[data-logout]')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.session);
    state.session = null;
    render();
  });
  document.querySelectorAll('[data-open-post]').forEach((button) => {
    button.addEventListener('click', () => openPost(Number(button.dataset.openPost)));
  });
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (state.mode === 'login') {
    const user = state.users.find(
      (item) => (item.email.toLowerCase() === email || item.username.toLowerCase() === email) && item.password === password,
    );
    if (!user) {
      state.message = 'Login failed: demo email/username aur password check karein.';
      render();
      return;
    }
    persistSession({ username: user.username });
    render();
    return;
  }

  const fullName = String(formData.get('fullName') || '').trim();
  const username = String(formData.get('username') || '').trim().toLowerCase().replace(/[^a-z0-9._]/g, '');
  if (!fullName || !username || !email || password.length < 6) {
    state.message = 'Signup ke liye full name, valid username/email aur 6+ character password zaroori hai.';
    render();
    return;
  }
  if (state.users.some((user) => user.username === username || user.email === email)) {
    state.message = 'Ye username ya email demo app me already registered hai.';
    render();
    return;
  }
  const nextUser = { fullName, username, email, password, avatar: initialsFromName(fullName) };
  persistUsers([...state.users, nextUser]);
  persistSession({ username: nextUser.username });
  render();
}

function openPost(postId) {
  const post = posts.find((item) => item.id === postId);
  if (!post) return;
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <section class="post-modal" role="dialog" aria-modal="true">
      <div class="modal-art" style="background: ${post.image}"></div>
      <div class="modal-copy">
        <button class="close-button" type="button">×</button>
        <h2>${escapeHtml(post.title)}</h2>
        <p>Detailed post preview, reactions, comments aur save state ke saath polished social UI demo.</p>
        <strong>${post.likes} likes • ${post.comments} comments</strong>
      </div>
    </section>`;
  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target.classList.contains('close-button')) modal.remove();
  });
  document.body.append(modal);
}

render();
