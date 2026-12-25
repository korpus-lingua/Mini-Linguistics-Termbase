
const termList = document.getElementById("termList");
const searchInput = document.getElementById("searchInput");
const alphabetFilter = document.getElementById("alphabetFilter");
const totalTerms = document.getElementById("totalTerms");

let activeLetter = "ALL";

// Paparkan jumlah istilah
totalTerms.textContent = terms.length;

// Bina butang abjad A hingga Z
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
  const button = document.createElement("button");
  button.className = "letter";
  button.textContent = letter;
  button.dataset.letter = letter;

  alphabetFilter.appendChild(button);
});

// Paparkan senarai istilah
function displayTerms() {
  const keyword = searchInput.value.toLowerCase().trim();

  const filteredTerms = terms.filter(term => {
    const matchesSearch = [
      term.source,
      term.target,
      term.definition,
      term.context,
      term.example
    ].some(value => value.toLowerCase().includes(keyword));

    const matchesLetter =
      activeLetter === "ALL" ||
      term.target.toUpperCase().startsWith(activeLetter) ||
      term.source.toUpperCase().startsWith(activeLetter);

    return matchesSearch && matchesLetter;
  });

  termList.innerHTML = "";

  if (filteredTerms.length === 0) {
    termList.innerHTML = "<p>Tiada istilah dijumpai.</p>";
    return;
  }

  filteredTerms.forEach(term => {
    const card = document.createElement("div");
    card.className = "term-card";

    card.innerHTML = `
      <h3>${escapeHTML(term.target)}</h3>
      <p class="english">${escapeHTML(term.source)}</p>
      <p>${escapeHTML(term.definition)}</p>
      <small>Klik untuk melihat maklumat lanjut →</small>
    `;

    card.addEventListener("click", () => showDetails(term));
    termList.appendChild(card);
  });
}

// Paparkan maklumat lengkap istilah
function showDetails(term) {
  const oldModal = document.getElementById("termModal");
  if (oldModal) oldModal.remove();

  const modal = document.createElement("div");
  modal.id = "termModal";
  modal.className = "term-modal";

  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" aria-label="Tutup">&times;</button>
      <p class="eyebrow">LINGUISTIC TERMINOLOGY</p>
      <h2>${escapeHTML(term.target)}</h2>
      <p class="english">${escapeHTML(term.source)}</p>

      <hr>

      <h4>Definisi</h4>
      <p>${escapeHTML(term.definition)}</p>

      <h4>Konteks Penggunaan</h4>
      <p>${escapeHTML(term.context)}</p>

      <h4>Contoh Ayat</h4>
      <p>${escapeHTML(term.example)}</p>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector(".modal-close").addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) modal.remove();
  });
}

// Elakkan kandungan istilah dibaca sebagai HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Fungsi carian
searchInput.addEventListener("input", displayTerms);

// Fungsi penapis abjad
alphabetFilter.addEventListener("click", event => {
  const button = event.target.closest(".letter");
  if (!button) return;

  activeLetter = button.dataset.letter;

  document.querySelectorAll(".letter").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");
  displayTerms();
});

// Paparan awal
displayTerms();
