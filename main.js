/* ▼▼▼ აქ ჩაწერე შენი ბმულები (ერთხელ, ყველა გვერდზე შეიცვლება) ▼▼▼ */
const PROJECT_LINKS = {
  github: '',   // მაგ.: 'https://github.com/username/qvevri-site'
  netlify: ''   // მაგ.: 'https://my-site.netlify.app'
};
/* ▲▲▲ */

document.documentElement.classList.add('js');
document.querySelectorAll('[data-link]').forEach(a => {
  const url = PROJECT_LINKS[a.dataset.link];
  if (url) a.href = url;
});

// მობილური მენიუ
const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click', () => {
  const open = document.getElementById('menu').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

const press = (buttons, active) => buttons.forEach(b => b.setAttribute('aria-pressed', b === active));
const say = (form, text, ok) => {
  const el = form.querySelector('.status');
  el.textContent = text;
  el.className = 'status ' + (ok ? 'ok' : 'err');
};

// ღვინის ფილტრი
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(btn => btn.addEventListener('click', () => {
  press(filters, btn);
  document.querySelectorAll('.card').forEach(c => {
    c.hidden = btn.dataset.filter !== 'all' && c.dataset.type !== btn.dataset.filter;
  });
}));

// საკონტაქტო ფორმა (Netlify Forms)
const contact = document.getElementById('contact-form');
if (contact) contact.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(contact)).toString()
    });
    if (!res.ok) throw new Error(res.status);
    contact.reset();
    say(contact, 'მადლობა! შეტყობინება გაიგზავნა.', true);
  } catch {
    say(contact, 'ვერ გაიგზავნა. ფორმა მუშაობს Netlify-ზე ატვირთვის შემდეგ.', false);
  }
});

// რეგისტრაცია / შესვლა (სასწავლო დემო, სერვერის გარეშე)
const login = document.getElementById('login-form');
if (login) {
  const register = document.getElementById('register-form');
  const forms = document.getElementById('auth-forms');
  const welcome = document.getElementById('welcome');
  const tabs = document.querySelectorAll('[data-tab]');

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // პაროლი ღია ტექსტად არ ინახება
  const hash = async text => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
  };

  const show = name => {
    forms.hidden = !!name;
    welcome.hidden = !name;
    if (name) document.getElementById('welcome-text').textContent = `გამარჯობა, ${name}!`;
  };

  tabs.forEach(tab => tab.addEventListener('click', () => {
    press(tabs, tab);
    [login, register].forEach(f => f.hidden = f.id !== tab.dataset.tab);
  }));

  register.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(register));
    if (d.password !== d.confirm) return say(register, 'პაროლები არ ემთხვევა.', false);
    const users = read('users', []);
    const email = d.email.trim().toLowerCase();
    if (users.some(u => u.email === email)) return say(register, 'ეს ელფოსტა უკვე რეგისტრირებულია.', false);
    try {
      users.push({ name: d.name.trim(), email, pass: await hash(d.password) });
      write('users', users);
      write('session', email);
      register.reset();
      show(d.name.trim());
    } catch {
      say(register, 'ბრაუზერმა მონაცემების შენახვა ვერ შეძლო.', false);
    }
  });

  login.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(login));
    try {
      const pass = await hash(d.password);
      const user = read('users', []).find(u => u.email === d.email.trim().toLowerCase() && u.pass === pass);
      if (!user) return say(login, 'ელფოსტა ან პაროლი არასწორია.', false);
      write('session', user.email);
      login.reset();
      show(user.name);
    } catch {
      say(login, 'შესვლა ვერ მოხერხდა ამ ბრაუზერში.', false);
    }
  });

  document.getElementById('logout').addEventListener('click', () => {
    try { localStorage.removeItem('session'); } catch {}
    show(null);
  });

  const current = read('users', []).find(u => u.email === read('session', null));
  show(current ? current.name : null);
}
