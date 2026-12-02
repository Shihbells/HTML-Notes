const lessons = {
  structure: {
    title: "Page structure", kicker: "LESSON 01 · FOUNDATIONS",
    intro: "Every HTML page has a basic structure. Think of it as the frame that holds all your page content together.",
    concept: "A page's skeleton",
    copy: "The <!DOCTYPE html> declaration tells the browser to use modern HTML. The html element wraps the whole document. The head contains page information, while the body contains the content visitors see.",
    code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My first page</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n  <p>Welcome to my page.</p>\n</body>\n</html>',
      preview: `<main><span class="tag">MY FIRST WEBSITE</span><h1>Hello, world! 🌷</h1><p>Welcome to my very first webpage. I'm learning how HTML gives content its structure.</p><a class="link" href="#">A little link →</a></main>`
  },
  elements: {
    title: "Elements & tags", kicker: "LESSON 02 · FOUNDATIONS",
    intro: "HTML uses elements to describe different kinds of content. Tags are the markers we write to create those elements.",
    concept: "Tags make elements",
    copy: "Most elements use an opening tag and a closing tag, with content in between. The closing tag has a forward slash. Some elements, such as img and br, are void elements and do not wrap content.",
    code: '<p>This is a paragraph.</p>\n<strong>This text is important.</strong>\n<br>\n<img src="flower.jpg" alt="A flower">',
      preview: `<main><h1>Little things on my page</h1><p>This is a regular paragraph.</p><p><strong>This part is important.</strong></p><p>And here is a little note with a<br>line break in the middle.</p><button>Say hello</button></main>`
  },
  text: {
    title: "Text & headings", kicker: "LESSON 03 · CONTENT",
    intro: "Headings create a content outline, while paragraphs and text-level elements help communicate your message.",
    concept: "Give text some structure",
    copy: "HTML has six heading levels, from h1 (highest importance) to h6 (lowest). Use headings for structure, not just to make text look bigger. Use p for paragraphs and strong or em when the meaning calls for emphasis.",
    code: '<h1>My garden journal</h1>\n<h2>Today’s notes</h2>\n<p>I learned a little HTML today.</p>\n<p><strong>Remember:</strong> practise often.</p>\n<p>This is <em>important</em> to me.</p>',
      preview: `<main><span class="tag">MY GARDEN JOURNAL</span><h1>Today's notes</h1><p>I learned a little HTML today.</p><h2>Something to remember</h2><p><strong>Practice often.</strong> Small steps add up.</p><p><em>Keep being curious.</em> ✿</p></main>`
  },
  links: {
    title: "Links", kicker: "LESSON 04 · NAVIGATION",
    intro: "Links connect your page to another page, a file, or a specific place within the same page.",
    concept: "Connect one place to another",
    copy: "The anchor element (a) creates a link. Its href attribute tells the browser where the link should go. Link text should describe the destination so people know what to expect.",
    code: '<a href="https://developer.mozilla.org/">\n  Visit MDN Web Docs\n</a>\n\n<a href="about.html">About this website</a>',
      preview: `<main><span class="tag">COME ON IN</span><h1>Explore my little corner</h1><p>Links help visitors move from one page to another.</p><a class="button-link" href="#about">Visit the about page ↗</a><p class="subtle"><a href="#notes">Read my latest notes</a></p></main>`
  },
  images: {
    title: "Images", kicker: "LESSON 05 · MEDIA",
    intro: "The img element places an image on a page. A useful text alternative makes the image more accessible.",
    concept: "Add images thoughtfully",
    copy: "The src attribute points to the image file. The alt attribute provides alternative text for people who cannot see the image or when it cannot load. The img element is a void element, so it has no closing tag.",
    code: '<img src="images/flower.jpg"\n     alt="A pink flower in a garden"\n     width="400">',
      preview: `<main><span class="tag">A LITTLE GALLERY</span><h1>Flowers in bloom</h1><p>A picture can make a page feel more alive.</p><img class="flower-photo" src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900" alt="A bunch of soft pink and white flowers"><p class="subtle">A flower study · Spring collection</p></main>`
  }
};

const $ = (selector) => document.querySelector(selector);
const allLessons = Object.keys(lessons);
let currentLesson = null;
function showView(name) {
  ["welcome", "lesson", "playground", "snippets", "notes", "search"].forEach(view => {
    $(`#${view}-view`).classList.toggle("hidden", view !== name);
  });
}
function renderLessonPreview(content) {
  const page = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>
    *{box-sizing:border-box}body{margin:0;padding:clamp(18px,5vw,38px);font-family:Arial,sans-serif;color:#393247;background:#fffdfb}main{max-width:620px;margin:0 auto}.tag{display:inline-block;padding:6px 9px;border-radius:20px;background:#f6eef5;color:#987b9e;font-size:10px;font-weight:700;letter-spacing:1px}h1{font-size:clamp(25px,5vw,38px);line-height:1.15;margin:16px 0 10px;color:#43384f}h2{font-size:19px;margin:24px 0 8px;color:#665475}p{font-size:14px;line-height:1.75;color:#777184}strong{color:#5d496c}.link{display:inline-block;margin-top:8px;color:#8e70ae;text-decoration:none;font-weight:700}.button-link,button{display:inline-block;margin-top:10px;padding:11px 15px;border-radius:8px;background:#8e7bc2;color:white;text-decoration:none;font-size:13px;font-weight:700;border:0}.subtle{font-size:12px;color:#a39aaa}.subtle a{color:#8e70ae}.flower-photo{display:block;width:100%;max-height:230px;object-fit:cover;border-radius:12px;margin-top:18px}
  </style></head><body>${content}</body></html>`;
  $("#lesson-preview").srcdoc = page;
}

function openLesson(id) {
  const lesson = lessons[id];
  if (!lesson) return;
  currentLesson = id;
  $(".nav-link.active")?.classList.remove("active");
  document.querySelector(`.nav-link[data-lesson="${id}"]`)?.classList.add("active");
  $("#lesson-kicker").textContent = lesson.kicker;
  $("#lesson-title").textContent = lesson.title;
  $("#lesson-intro").textContent = lesson.intro;
  $("#concept-title").textContent = lesson.concept;
  $("#concept-copy").textContent = lesson.copy;
  $("#lesson-code").textContent = lesson.code;
  showView("lesson");
  // Reveal the notebook before updating srcdoc so the iframe reliably paints
  // when lessons are opened from the sidebar as well as from the landing cards.
  renderLessonPreview(lesson.preview);
  const nextButton = $("#next-lesson");
  nextButton.textContent = allLessons.indexOf(id) === allLessons.length - 1 ? "Close notebook" : "Next lesson →";
  window.scrollTo({top: 0, behavior: "smooth"});
}
function openPlayground() {
  showView("playground");
  runPreview();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function runPreview() {
  const html = $("#playground-code").value;
  $("#preview-frame").srcdoc = html;
}
const snippetStorageKey = "html-garden-snippets-v1";
const personalNotesKey = "html-garden-notes-v2";
let personalNotes = [];
let activeNoteId = null;
let notesFilter = "all";
function readPersonalNotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(personalNotesKey) || "null");
    if (Array.isArray(saved)) return saved;
    // Bring forward the single-note version from the earlier HTML Garden update.
    const old = JSON.parse(localStorage.getItem("html-garden-personal-notes-v1") || "null");
    if (old && (old.title || old.body)) {
      const migrated = [{id: `note-${Date.now()}`, title: old.title || "Untitled note", body: old.body || "", pinned: false, updatedAt: old.updatedAt || new Date().toISOString()}];
      localStorage.setItem(personalNotesKey, JSON.stringify(migrated));
      return migrated;
    }
    return [];
  } catch { return []; }
}
function writePersonalNotes() {
  localStorage.setItem(personalNotesKey, JSON.stringify(personalNotes));
}
function openPersonalNotes() {
  personalNotes = readPersonalNotes();
  showView("notes");
  if (!activeNoteId || !personalNotes.some(note => note.id === activeNoteId)) {
    activeNoteId = personalNotes[0]?.id || null;
  }
  renderNotesList();
  loadActiveNote();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function renderNotesList() {
  const query = $("#notes-filter").value.trim().toLowerCase();
  const filtered = personalNotes.filter(note => (notesFilter !== "pinned" || note.pinned) && (!query || `${note.title} ${note.body}`.toLowerCase().includes(query))).sort((a,b) => Number(b.pinned)-Number(a.pinned) || new Date(b.updatedAt)-new Date(a.updatedAt));
  $("#notes-list").innerHTML = filtered.length ? filtered.map(note => `<button class="notes-list-item ${note.id === activeNoteId ? "active" : ""}" data-note-id="${escapeHtml(note.id)}"><span class="notes-list-item-title">${note.pinned ? "★ " : ""}${escapeHtml(note.title || "Untitled note")}</span><span class="notes-list-item-date">${new Date(note.updatedAt).toLocaleDateString(undefined,{month:"short",day:"numeric"})}</span><span class="notes-list-item-preview">${escapeHtml((note.body || "No additional text").replace(/\s+/g," ").slice(0,75))}</span></button>`).join("") : `<p class="notes-empty">${query ? "No notes match that search." : notesFilter === "pinned" ? "No pinned notes yet." : "Your notebook is empty. Create your first note!"}</p>`;
  $("#notes-list").querySelectorAll("[data-note-id]").forEach(button => button.addEventListener("click", () => {
    savePersonalNotes(false);
    activeNoteId = button.dataset.noteId;
    loadActiveNote(); renderNotesList();
  }));
}
function loadActiveNote() {
  const note = personalNotes.find(item => item.id === activeNoteId);
  $("#personal-notes-title").value = note?.title || "";
  $("#personal-notes-body").value = note?.body || "";
  const disabled = !note;
  ["#personal-notes-title", "#personal-notes-body", "#notes-save", "#notes-pin", "#notes-export", "#notes-delete"].forEach(sel => $(sel).disabled = disabled);
  $("#notes-pin").textContent = note?.pinned ? "★ Pinned" : "☆ Pin";
  $("#notes-save-status").textContent = note ? "Saved" : "Create a note to begin";
  $("#notes-updated").textContent = note ? `Edited ${new Date(note.updatedAt).toLocaleString()}` : "Your ideas, all in one place ✿";
  updateNoteWordCount();
}
function savePersonalNotes(showFeedback = true) {
  const note = personalNotes.find(item => item.id === activeNoteId);
  if (!note) return;
  note.title = $("#personal-notes-title").value.trim() || "Untitled note";
  note.body = $("#personal-notes-body").value;
  note.updatedAt = new Date().toISOString();
  try {
    writePersonalNotes();
    if (showFeedback) $("#notes-save-status").textContent = "Saved ✓";
    $("#notes-updated").textContent = `Edited ${new Date(note.updatedAt).toLocaleString()}`;
    renderNotesList();
  } catch {
    $("#notes-save-status").textContent = "Unable to save — browser storage may be full";
  }
}
function createPersonalNote() {
  const note = {id: window.crypto?.randomUUID ? crypto.randomUUID() : `note-${Date.now()}`, title: "", body: "", pinned: false, updatedAt: new Date().toISOString()};
  personalNotes.unshift(note); activeNoteId = note.id;
  try { writePersonalNotes(); } catch { alert("Unable to create a note. Browser storage may be full."); }
  notesFilter = "all";
  document.querySelectorAll(".notes-filter-tab").forEach(button => button.classList.toggle("active", button.dataset.notesFilter === "all"));
  $("#notes-filter").value = "";
  renderNotesList(); loadActiveNote(); $("#personal-notes-title").focus();
}
function updateNoteWordCount() {
  const words = $("#personal-notes-body").value.trim().split(/\s+/).filter(Boolean).length;
  $("#notes-word-count").textContent = `${words} ${words === 1 ? "word" : "words"}`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function insertNoteText(text) {
  const editor = $("#personal-notes-body");
  const start = editor.selectionStart, end = editor.selectionEnd;
  editor.setRangeText(text, start, end, "end"); editor.focus();
  savePersonalNotes(); updateNoteWordCount();
}
let activeSnippetTab = "html";
let editingSnippetId = null;
function getSnippetCode() {
  return {
    html: $("#snippet-html").value,
    css: $("#snippet-css").value,
    js: $("#snippet-js").value
  };
}
function buildSnippetDocument(code) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${code.css}</style></head><body>${code.html}<script>${code.js.replace(/<\/script/gi, "<\\/script")}<\/script></body></html>`;
}
function updateSnippetPreview() {
  $("#snippet-preview").srcdoc = buildSnippetDocument(getSnippetCode());
}
function readSavedSnippets() {
  try { return JSON.parse(localStorage.getItem(snippetStorageKey) || "[]"); }
  catch { return []; }
}
function writeSavedSnippets(items) {
  localStorage.setItem(snippetStorageKey, JSON.stringify(items));
}
function openSnippets() {
  showView("snippets");
  updateSnippetPreview();
  renderSavedSnippets();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function setSnippetTab(tab) {
  activeSnippetTab = tab;
  document.querySelectorAll(".snippet-tab").forEach(button => button.classList.toggle("active", button.dataset.codeTab === tab));
  document.querySelectorAll(".snippet-code-editor").forEach(editor => editor.classList.toggle("hidden", editor.dataset.codeEditor !== tab));
}
function loadSnippet(id) {
  const item = readSavedSnippets().find(snippet => snippet.id === id);
  if (!item) return;
  editingSnippetId = item.id;
  $("#snippet-name").value = item.name;
  $("#snippet-html").value = item.html;
  $("#snippet-css").value = item.css;
  $("#snippet-js").value = item.js;
  setSnippetTab("html");
  updateSnippetPreview();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function renderSavedSnippets() {
  const items = readSavedSnippets();
  $("#snippet-count").textContent = `${items.length} preset${items.length === 1 ? "" : "s"}`;
  const shelf = $("#saved-snippets");
  shelf.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-snippets";
    empty.textContent = "Your saved presets will grow here. Make something and save it!";
    shelf.appendChild(empty);
    return;
  }
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "saved-snippet-card";
    const title = document.createElement("h3");
    title.textContent = item.name;
    const meta = document.createElement("p");
    meta.textContent = `Saved ${new Date(item.updatedAt).toLocaleDateString()}`;
    const actions = document.createElement("div");
    actions.className = "saved-snippet-actions";
    const edit = document.createElement("button");
    edit.className = "tiny-btn snippet-load-btn";
    edit.textContent = "Open & edit";
    edit.addEventListener("click", () => loadSnippet(item.id));
    const copy = document.createElement("button");
    copy.className = "tiny-btn snippet-copy-btn";
    copy.textContent = "Copy all";
    copy.addEventListener("click", () => copyText(buildSnippetDocument(item), copy, "Copied ✓"));
    const remove = document.createElement("button");
    remove.className = "tiny-btn snippet-delete-btn";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      if (!confirm(`Delete “${item.name}”?`)) return;
      writeSavedSnippets(readSavedSnippets().filter(saved => saved.id !== item.id));
      if (editingSnippetId === item.id) editingSnippetId = null;
      renderSavedSnippets();
    });
    actions.append(edit, copy, remove);
    card.append(title, meta, actions);
    shelf.appendChild(card);
  });
}
async function copyText(value, button, successText) {
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successText;
  } catch {
    button.textContent = "Copy unavailable";
  }
  setTimeout(() => button.textContent = original, 1500);
}

function searchNotes(query) {
  const term = query.toLowerCase().trim();
  const results = allLessons.filter(id => {
    const lesson = lessons[id];
    return [lesson.title, lesson.intro, lesson.copy, lesson.code].join(" ").toLowerCase().includes(term);
  });
  $("#search-summary").textContent = `${results.length} topic${results.length === 1 ? "" : "s"} found for “${query}”.`;
  $("#search-results").innerHTML = "";
  results.forEach(id => {
    const button = document.createElement("button");
    button.className = "search-result";
    button.innerHTML = `<b>${lessons[id].title} ↗</b><p>${lessons[id].intro}</p>`;
    button.addEventListener("click", () => openLesson(id));
    $("#search-results").appendChild(button);
  });
  if (!results.length) $("#search-results").textContent = "No matching notes yet. Try another word.";
  showView("search");
}

document.querySelectorAll(".nav-link[data-lesson]").forEach(button => button.addEventListener("click", () => openLesson(button.dataset.lesson)));
document.querySelectorAll(".topic-card[data-go]").forEach(button => button.addEventListener("click", () => openLesson(button.dataset.go)));
$("#start-learning").addEventListener("click", () => openLesson("structure"));
$("#back-home").addEventListener("click", () => showView("welcome"));
$("#playground-back").addEventListener("click", () => showView("welcome"));
$("#open-playground").addEventListener("click", openPlayground);
$("#run-code").addEventListener("click", runPreview);
$("#reset-code").addEventListener("click", () => {
  $("#playground-code").value = `<h1>Hello, world! 🌷</h1>\n<p>I'm learning HTML in my own little garden.</p>\n<button>Click me</button>`;
  runPreview();
});
$("#next-lesson").addEventListener("click", () => {
  const index = allLessons.indexOf(currentLesson);
  if (index < allLessons.length - 1) openLesson(allLessons[index + 1]);
  else { currentLesson = null; showView("welcome"); }
});
$("#copy-code").addEventListener("click", async () => {
  const text = $("#lesson-code").textContent;
  try {
    await navigator.clipboard.writeText(text);
    $("#copy-code").textContent = "Copied ✓";
  } catch {
    $("#copy-code").textContent = "Select & copy";
  }
  setTimeout(() => $("#copy-code").textContent = "Copy code", 1600);
});
$("#open-snippets").addEventListener("click", openSnippets);
$("#open-notes").addEventListener("click", openPersonalNotes);
$("#notes-back").addEventListener("click", () => { savePersonalNotes(false); showView("welcome"); });
$("#notes-new").addEventListener("click", createPersonalNote);
$("#notes-save").addEventListener("click", () => savePersonalNotes(true));
$("#personal-notes-title").addEventListener("input", () => { const note = personalNotes.find(item => item.id === activeNoteId); if (note) { note.title = $("#personal-notes-title").value; $("#notes-save-status").textContent = "Unsaved changes"; renderNotesList(); } });
$("#personal-notes-body").addEventListener("input", () => { const note = personalNotes.find(item => item.id === activeNoteId); if (note) { note.body = $("#personal-notes-body").value; $("#notes-save-status").textContent = "Unsaved changes"; updateNoteWordCount(); renderNotesList(); } });
$("#notes-filter").addEventListener("input", renderNotesList);
document.querySelectorAll(".notes-filter-tab").forEach(button => button.addEventListener("click", () => { notesFilter = button.dataset.notesFilter; document.querySelectorAll(".notes-filter-tab").forEach(tab => tab.classList.toggle("active", tab === button)); renderNotesList(); }));
$("#notes-pin").addEventListener("click", () => { const note = personalNotes.find(item => item.id === activeNoteId); if (!note) return; note.pinned = !note.pinned; note.updatedAt = new Date().toISOString(); writePersonalNotes(); loadActiveNote(); renderNotesList(); });
$("#notes-delete").addEventListener("click", () => { const note = personalNotes.find(item => item.id === activeNoteId); if (!note || !confirm(`Delete “${note.title || "Untitled note"}”? This cannot be undone.`)) return; personalNotes = personalNotes.filter(item => item.id !== activeNoteId); activeNoteId = personalNotes[0]?.id || null; writePersonalNotes(); renderNotesList(); loadActiveNote(); });
$("#notes-export").addEventListener("click", () => { const note = personalNotes.find(item => item.id === activeNoteId); if (!note) return; const blob = new Blob([`${note.title || "Untitled note"}\n\n${note.body}`], {type:"text/plain;charset=utf-8"}); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `${(note.title || "html-garden-note").replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g,"-") || "note"}.txt`; link.click(); URL.revokeObjectURL(url); });
document.querySelectorAll("[data-note-insert]").forEach(button => button.addEventListener("click", () => insertNoteText(button.dataset.noteInsert)));
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s" && !$("#notes-view").classList.contains("hidden")) {
    event.preventDefault(); savePersonalNotes(true);
  }
});
$("#snippets-back").addEventListener("click", () => showView("welcome"));
document.querySelectorAll(".snippet-tab").forEach(button => button.addEventListener("click", () => setSnippetTab(button.dataset.codeTab)));
document.querySelectorAll(".snippet-code-editor").forEach(editor => editor.addEventListener("input", updateSnippetPreview));
$("#new-snippet").addEventListener("click", () => {
  editingSnippetId = null;
  $("#snippet-name").value = "";
  $("#snippet-html").value = "<h2>My new component</h2>\n<p>Start creating something...</p>";
  $("#snippet-css").value = "body { font-family: Arial, sans-serif; padding: 24px; }";
  $("#snippet-js").value = "";
  setSnippetTab("html");
  updateSnippetPreview();
});
$("#save-snippet").addEventListener("click", () => {
  const name = $("#snippet-name").value.trim();
  if (!name) {
    $("#snippet-name").focus();
    $("#snippet-name").placeholder = "Give your preset a name first!";
    return;
  }
  const code = getSnippetCode();
  const items = readSavedSnippets();
  const id = editingSnippetId || (window.crypto?.randomUUID ? crypto.randomUUID() : `snippet-${Date.now()}`);
  const existingIndex = items.findIndex(item => item.id === id);
  const saved = {id, name, ...code, updatedAt: new Date().toISOString()};
  if (existingIndex >= 0) items[existingIndex] = saved;
  else items.unshift(saved);
  try {
    writeSavedSnippets(items);
    editingSnippetId = id;
    renderSavedSnippets();
    $("#save-snippet").textContent = "Saved ✓";
    setTimeout(() => $("#save-snippet").textContent = "Save preset ♡", 1500);
  } catch {
    alert("Your browser storage is full. Try deleting an old preset first.");
  }
});
$("#copy-active-code").addEventListener("click", event => copyText($("#snippet-" + activeSnippetTab).value, event.currentTarget, "Copied ✓"));
$("#copy-all-code").addEventListener("click", event => copyText(buildSnippetDocument(getSnippetCode()), event.currentTarget, "Copied ✓"));

$("#search-input").addEventListener("keydown", event => {
  if (event.key === "Enter" && event.target.value.trim()) searchNotes(event.target.value);
});
$("#search-back").addEventListener("click", () => showView("welcome"));
