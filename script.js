const idea = document.querySelector("#idea");
const send = document.querySelector("#send");
const composer = document.querySelector("#composer");
const springboard = document.querySelector("#springboard");
const building = document.querySelector("#building");
const buildName = document.querySelector("#buildName");
const stageLabel = document.querySelector("#stageLabel");
const progress = document.querySelector("#progress");
const bigIcon = document.querySelector("#bigIcon");

idea.addEventListener("input", () => {
  send.disabled = idea.value.trim().length === 0;
});

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = idea.value.trim();
  if (!text) return;

  springboard.style.opacity = "0";
  springboard.style.transform = "scale(.96)";
  building.classList.add("visible");
  buildName.textContent = text.replace(/[.!]$/, "").slice(0, 42);
  send.disabled = true;
  idea.disabled = true;

  const stages = [
    ["Imagining", "✨", 18],
    ["Designing", "🎨", 44],
    ["Building", "🧱", 72],
    ["Finishing", "🚀", 100]
  ];

  stages.forEach(([label, icon, amount], index) => {
    setTimeout(() => {
      stageLabel.textContent = label;
      bigIcon.textContent = icon;
      progress.style.width = `${amount}%`;
    }, 700 + index * 900);
  });

  setTimeout(() => {
    stageLabel.textContent = "Ready";
    bigIcon.textContent = "✅";
  }, 4300);
});
