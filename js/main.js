
/* ========= Helpers ========= */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const debounce = (fn, ms = 200) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

/* ========= Constants / State ========= */
const API_URL = 'https://jsonplaceholder.typicode.com/users';
const ACCENTS = ['pink', 'orange', 'green', 'blue', 'purple'];

const state = {
 users: [],
 query: '',
 sortDir: 'asc',
 favorites: new Set(JSON.parse(localStorage.getItem('uh:favorites') || '[]')),
};

const saveFavs = () => localStorage.setItem('uh:favorites', JSON.stringify([...state.favorites]));

/* ========= Bootstrap ========= */
document.addEventListener('DOMContentLoaded', init);

async function init() {

 $('#year').textContent = String(new Date().getFullYear());

 bindToolbar();


 mountSkeleton(8);


 try {
  state.users = await fetchUsers();
  render();
 } catch (e) {
  showError();
 }
}

/* ========= Data ========= */
async function fetchUsers() {
 const res = await fetch(API_URL);
 if (!res.ok) throw new Error('Network error');
 /** @type {Array<{id:number,name:string,email:string,address:{city:string}}>} */
 const data = await res.json();
 return data.slice(0, 10);
}

/* ========= Toolbar events ========= */
function bindToolbar() {
 const searchInput = $('#searchInput');
 const clearBtn = $('#clearSearch');
 const sortBtn = $('#sortButton');

 const onSearch = debounce((value) => {
  state.query = value;
  render();
 }, 200);

 searchInput.addEventListener('input', (e) => onSearch(e.target.value));
 clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  state.query = '';
  render();
  searchInput.focus();
 });

 sortBtn.addEventListener('click', () => {
  state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
  sortBtn.setAttribute('aria-pressed', String(state.sortDir === 'desc'));
  render();
 });
}

/* ========= Rendering ========= */
function highlight(text, query) {
 if (!query) return text;
 const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
 const re = new RegExp(`(${safe})`, 'ig');
 return text.replace(re, '<mark>$1</mark>');
}

function computeVisible() {
 const q = state.query.trim().toLowerCase();
 const filtered = q ? state.users.filter(u => u.name.toLowerCase().includes(q)) : [...state.users];
 const dir = state.sortDir === 'asc' ? 1 : -1;

 filtered.sort((a, b) => {
  const d = a.name.length - b.name.length;
  if (d !== 0) return d * dir;
  return a.name.localeCompare(b.name) * dir;
 });

 return filtered;
}

function render() {
 const grid = $('#grid');
 const users = computeVisible();


 $('#statFound').textContent = String(users.length);
 $('#statFav').textContent = String(state.favorites.size);
 $('#statTotal').textContent = String(state.users.length);


 $('#emptyState').hidden = users.length !== 0;


 const frag = document.createDocumentFragment();

 users.forEach((u, idx) => {
  const accent = ACCENTS[idx % ACCENTS.length];
  const isFav = state.favorites.has(u.id);

  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
  <div class="accent ${accent}"></div>
  <div class="card-body">
    <div class="head">
      <div class="avatar ${accent}" aria-hidden="true">${u.name?.[0] ?? '?'}</div>
      <div class="info">
        <div class="title-row">
          <h3 class="name">${highlight(u.name, state.query)}</h3>
          <span class="city">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
            ${u.address?.city ?? '—'}
          </span>
        </div>
      </div>
    </div>

    <ul class="meta">
      <li class="email-pill">
        <svg class="email-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8 5 8-5v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8zm8 3L4 6h16l-8 5z"/></svg>
        <a href="mailto:${u.email}">${u.email}</a>
      </li>
    </ul>
  </div>

  <div class="actions">
    <div class="left">
      <button class="star-only" aria-pressed="${isFav}" aria-label="Toggle favorite for ${u.name}" data-id="${u.id}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      </button>
    </div>
    <div class="right">
      <a class="link" href="#" aria-label="View profile of ${u.name}">
  View Profile
  <svg class="chev" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</a>
    </div>
  </div>
`;


  frag.appendChild(card);
 });

 grid.innerHTML = '';
 grid.appendChild(frag);


 $$('.star-only', grid).forEach(btn => {
  btn.addEventListener('click', () => {
   const id = Number(btn.getAttribute('data-id'));
   if (state.favorites.has(id)) state.favorites.delete(id);
   else state.favorites.add(id);
   saveFavs();
   render();
  });
 });

}

/* ========= Skeletons & Errors ========= */
function mountSkeleton(n = 6) {
 const grid = $('#grid');
 const frag = document.createDocumentFragment();
 for (let i = 0; i < n; i++) {
  const c = document.createElement('article');
  c.className = 'card skeleton';
  c.innerHTML = `
      <div class="accent"></div>
      <div class="card-body">
        <div class="head">
          <div class="avatar" style="border-radius:12px"></div>
          <h3 class="name skeleton"></h3>
        </div>
        <div class="line skeleton" style="width:60%; height:12px; margin-top:8px"></div>
        <div class="line skeleton" style="width:40%; height:12px; margin-top:8px"></div>
      </div>
      <div class="actions" aria-hidden="true">
        <span class="line skeleton" style="width:40%; height:14px"></span>
        <span class="line skeleton" style="width:30%; height:30px"></span>
      </div>
    `;
  frag.appendChild(c);
 }
 grid.innerHTML = '';
 grid.appendChild(frag);
}

function showError() {
 const grid = $('#grid');
 grid.innerHTML = `
    <div class="empty-state">
      Помилка завантаження.
      <button class="btn-sort" id="retryBtn" style="margin-left:8px">Повторити</button>
    </div>
  `;
 $('#retryBtn').addEventListener('click', () => {
  mountSkeleton(8);
  fetchUsers()
   .then(users => { state.users = users; render(); })
   .catch(showError);
 }, { once: true });
}

