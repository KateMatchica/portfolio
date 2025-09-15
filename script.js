
// ===== Theme Toggle =====
const toggleBtn = document.getElementById('theme-toggle');

// Load saved theme from localStorage (if any)
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-mode');
  toggleBtn.textContent = '☀️';
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  toggleBtn.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ===== Editable About Section =====
const editBtn = document.getElementById('edit-about');
const aboutText = document.getElementById('about-text');

editBtn.addEventListener('click', () => {
  const isEditing = aboutText.getAttribute('contenteditable') === 'true';

  if (isEditing) {
    aboutText.setAttribute('contenteditable', 'false');
    editBtn.textContent = 'Edit';
    localStorage.setItem('aboutText', aboutText.innerText); // save to localStorage
    alert('Changes saved!');
  } else {
    aboutText.setAttribute('contenteditable', 'true');
    aboutText.focus();
    editBtn.textContent = 'Save';
  }
});

// Load saved About section text (if any)
if (localStorage.getItem('aboutText')) {
  aboutText.innerText = localStorage.getItem('aboutText');
}
