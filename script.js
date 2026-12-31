
const termList = document.getElementById("termList");
const searchInput = document.getElementById("searchInput");
const alphabetFilter = document.getElementById("alphabetFilter");
const totalTerms = document.getElementById("totalTerms");

let activeLetter = "ALL";

totalTerms.textContent = terms.length;

// Bina butang abjad
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
  const button = document.createElement("button");
  button.className = "letter";
  button.textContent = letter;
  button.dataset.letter = letter;
  alphabetFilter.appendChild(button);
});

// Lindungi kandungan HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Paparkan Bahasa Melayu dan terjemahan Inggeris
function bilingualText(malay, english) {
  return `
    <p>${escapeHTML(malay)}</p>
    <p class="translation-en">
      <em>${escapeHTML(english || "Terjemahan belum tersedia.")}</em>
    </p>
  `;
}
// Paparkan senarai istilah
function displayTerms() {
  const keyword = searchInput.value.toLowerCase().trim();

  const filteredTerms = terms.filter(term => {
    const translation = englishTranslations[term.id] || {};

    const searchable = [
      term.source,
      term.target,
      term.definition,
      term.context,
      term.example,
      translation.definition,
      translation.context,
      translation.example
    ];

    const matchesSearch = searchable.some(value =>
      String(value || "").toLowerCase().includes(keyword)
    );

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
    const translation = englishTranslations[term.id] || {};

    const card = document.createElement("div");
    card.className = "term-card";

    card.innerHTML = `
      <h3>${escapeHTML(term.target)}</h3>
      <p class="english">${escapeHTML(term.source)}</p>

      ${bilingualText(term.definition, translation.definition)}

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

  const translation = englishTranslations[term.id] || {};

  const modal = document.createElement("div");
  modal.id = "termModal";
  modal.className = "term-modal";

  modal.innerHTML = `
    <div class="modal-content">

      <button class="modal-close" aria-label="Tutup">
        &times;
      </button>

      <p class="eyebrow">ISTILAH LINGUISTIK</p>

      <h2>${escapeHTML(term.target)}</h2>
      <p class="english">${escapeHTML(term.source)}</p>

      <hr>

      <h4>Definisi</h4>
      ${bilingualText(term.definition, translation.definition)}

      <h4>Konteks Penggunaan</h4>
      ${bilingualText(term.context, translation.context)}

      <h4>Contoh Ayat</h4>
      ${bilingualText(term.example, translation.example)}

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
