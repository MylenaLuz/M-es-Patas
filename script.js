/* Ano no rodapé */
document.getElementById('ano').textContent = new Date().getFullYear();

/* Tema claro/escuro com persistência */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

/* ===== Galeria com modal ===== */
const thumbs = Array.from(document.querySelectorAll('.item img'));
const lightbox = document.getElementById('lightbox');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const btnClose = document.querySelector('.modal-close');
const btnPrev = document.querySelector('.modal-nav.prev');
const btnNext = document.querySelector('.modal-nav.next');

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  const img = thumbs[currentIndex];
  const full = img.dataset.full || img.src;
  modalImg.src = full;
  modalImg.alt = img.alt || '';
  const nome = img.dataset.nome || '';
  const idade = img.dataset.idade ? ` • ${img.dataset.idade}` : '';
  const desc = img.dataset.desc ? ` — ${img.dataset.desc}` : '';
  modalCaption.textContent = `${nome}${idade}${desc}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  modalImg.src = '';
}
function showPrev() {
  currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
  openModal(currentIndex);
}
function showNext() {
  currentIndex = (currentIndex + 1) % thumbs.length;
  openModal(currentIndex);
}

thumbs.forEach((img, i) => {
  img.addEventListener('click', () => openModal(i));
  img.style.cursor = 'zoom-in';
});
btnClose.addEventListener('click', closeModal);
btnPrev.addEventListener('click', showPrev);
btnNext.addEventListener('click', showNext);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeModal(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

/* ===== Botões "Ver foto" e "Adotar" nos cards ===== */
document.querySelectorAll('.card .ver').forEach((btn, idx) => {
  btn.addEventListener('click', () => openModal(idx));
});

const form = document.getElementById('formAdocao');
const inputPet = document.getElementById('pet');
document.querySelectorAll('.card .adotar').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const card = e.currentTarget.closest('.card');
    const img = card.querySelector('img');
    const nome = img.dataset.nome || card.querySelector('.card-title')?.textContent?.trim() || '';
    inputPet.value = nome.replace(/•.*$/, '').trim(); // apenas o nome
    document.getElementById('adocao').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ===== Modal de confirmação de envio ===== */
const confirmModal = document.getElementById('confirmModal');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn  = document.getElementById('cancelBtn');

function openConfirm() {
  confirmModal.classList.add('open');
  confirmModal.setAttribute('aria-hidden', 'false');
}
function closeConfirm() {
  confirmModal.classList.remove('open');
  confirmModal.setAttribute('aria-hidden', 'true');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  openConfirm();
});
cancelBtn.addEventListener('click', closeConfirm);
confirmBtn.addEventListener('click', () => {
  // Modo simples: abrir o cliente de e-mail com os dados (sem backend).
  const dados = new FormData(form);
  const corpo =
    `Pet: ${dados.get('pet')}\n` +
    `Nome: ${dados.get('nome')}\n` +
    `E-mail: ${dados.get('email')}\n` +
    `Telefone: ${dados.get('telefone') || ''}\n` +
    `Moradia: ${dados.get('moradia')}\n\n` +
    `Mensagem:\n${dados.get('mensagem')}\n`;

  const para = "contato@maesepatas.org";
  const assunto = encodeURIComponent("Interesse em adoção — Mães & Patas");
  const body = encodeURIComponent(corpo);

  window.location.href = `mailto:${para}?subject=${assunto}&body=${body}`;

  closeConfirm();
  form.reset();
});

/* Preenche o ano no footer */
document.getElementById('ano').textContent = new Date().getFullYear();