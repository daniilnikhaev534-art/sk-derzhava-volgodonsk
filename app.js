const areaEl = document.getElementById("c-area");
const lightsEl = document.getElementById("c-lights");
const areaVal = document.getElementById("area-val");
const lightsVal = document.getElementById("lights-val");
const chanEl = document.getElementById("opt-chandeliers");
const cornEl = document.getElementById("opt-cornice");
const sumTex = document.getElementById("sum-tex");
const sumArea = document.getElementById("sum-area");
const sumLights = document.getElementById("sum-lights");
const sumExtra = document.getElementById("sum-extra");
const taskEl = document.getElementById("d-task");

let selectedTex = "Матовый потолок";

function updateCalc() {
  const area = areaEl.value;
  const lights = lightsEl.value;
  const extras = [];
  if (chanEl.checked) extras.push("установка люстры");
  if (cornEl.checked) extras.push("скрытый карниз");
  const extraTxt = extras.length ? extras.join(", ") : "без доп. узлов";

  areaVal.textContent = area;
  lightsVal.textContent = lights;
  sumTex.textContent = selectedTex;
  sumArea.textContent = `${area} м²`;
  sumLights.textContent = `${lights} шт.`;
  sumExtra.textContent = extraTxt;

  taskEl.value = `${selectedTex}, площадь ${area} м², светильников: ${lights} шт. (${extraTxt})`;
}

document.querySelectorAll(".tex-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tex-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTex = btn.dataset.tex;
    updateCalc();
  });
});

[areaEl, lightsEl, chanEl, cornEl].forEach(el => el.addEventListener("input", updateCalc));

document.getElementById("apply-calc-btn").addEventListener("click", () => {
  updateCalc();
  document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
  document.getElementById("d-name").focus();
});

const form = document.getElementById("d-form");
const res = document.getElementById("d-res");
const pre = document.getElementById("d-pre");
const copyBtn = document.getElementById("d-copy");
const statusEl = document.getElementById("d-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("d-name").value.trim();
  const phone = document.getElementById("d-phone").value.trim();
  const task = taskEl.value.trim();
  const agree = document.getElementById("d-agree").checked;

  if (!name || !phone || !task || !agree) {
    res.hidden = false;
    pre.textContent = "Заполните имя, телефон, параметры замера и подтвердите согласие.";
    return;
  }
  const text = `Заявка на замер в СК Держава (Волгодонск)\nИмя: ${name}\nТелефон: ${phone}\nПараметры: ${task}`;
  pre.textContent = text;
  res.hidden = false;
  statusEl.textContent = "";
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    statusEl.textContent = "Скопировано. Можно отправить в MAX/WhatsApp на +7 (919) 899-92-96.";
  } catch { statusEl.textContent = "Выделите текст вручную."; }
});

document.querySelectorAll("[data-modal]").forEach(t => {
  t.addEventListener("click", () => { const m = document.getElementById(t.dataset.modal); if (m) m.hidden = false; });
});
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true; });
});

updateCalc();
