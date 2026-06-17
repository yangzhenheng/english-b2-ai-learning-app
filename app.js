const state = {
  day: null,
  vocabulary: [],
  templates: [],
  sentenceIndex: 0,
};

async function loadJson(path) {
  const response = await fetch(path);
  return response.json();
}

function renderDaily() {
  const daily = document.querySelector("#daily");
  daily.innerHTML = `
    <h2>${state.day.title}</h2>
    <ul>${state.day.tasks.map((task) => `<li>${task}</li>`).join("")}</ul>
  `;
  document.querySelector("#translationPrompt").textContent = state.day.translation_prompt;
}

function renderVocabulary() {
  document.querySelector("#vocabulary").innerHTML = state.vocabulary.map((item) => `
    <article class="card">
      <strong>${item.word}</strong>
      <p>${item.meaning}</p>
      <small>${item.example}</small>
    </article>
  `).join("");
}

function renderSentence() {
  const item = state.day.sentence_patterns[state.sentenceIndex];
  document.querySelector("#sentence").innerHTML = `
    <p><strong>${item.pattern}</strong></p>
    <p>${item.example}</p>
    <p>${item.prompt}</p>
  `;
}

function renderSpeaking() {
  document.querySelector("#speaking").innerHTML = state.templates.map((item) => `
    <article class="card">
      <strong>${item.scenario}</strong>
      <p>${item.template}</p>
    </article>
  `).join("");
}

function saveProgress() {
  const progress = {
    date: new Date().toISOString().slice(0, 10),
    completedDay: state.day.day,
    translation: document.querySelector("#translationInput").value,
  };
  localStorage.setItem("b2-progress", JSON.stringify(progress, null, 2));
  renderProgress();
}

function renderProgress() {
  document.querySelector("#progress").textContent = localStorage.getItem("b2-progress") || "No progress saved yet.";
}

async function init() {
  state.day = await loadJson("data/day1.json");
  state.vocabulary = await loadJson("data/vocabulary.json");
  state.templates = await loadJson("data/speaking_templates.json");
  renderDaily();
  renderVocabulary();
  renderSentence();
  renderSpeaking();
  renderProgress();
}

document.querySelector("#nextSentence").addEventListener("click", () => {
  state.sentenceIndex = (state.sentenceIndex + 1) % state.day.sentence_patterns.length;
  renderSentence();
});
document.querySelector("#saveProgress").addEventListener("click", saveProgress);

init();
